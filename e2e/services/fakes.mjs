// Stands in for the outside services: OpenAI, Paddle's API and an email inbox.
// The routes under /test are called by the tests themselves.
import { createHmac, randomUUID } from "node:crypto";
import { createServer } from "node:http";

const { PORT, BACKEND_URL, WEBHOOK_SECRET } = process.env;

const emails = [];
const customers = new Map();
const transactions = new Map();
const subscriptions = new Map();

const newId = (prefix) => `${prefix}_${randomUUID().replaceAll("-", "")}`;
const yearFromNow = () => {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  return date.toISOString();
};

// ---- OpenAI ----

const QUESTIONS = [
  "When did you first notice it?",
  "Does it get worse when you brake hard?",
  "How many miles are on the brake pads?",
];

const DIAGNOSIS = {
  summary: "Worn front brake pads",
  severity: "High",
  drive_safety: "caution",
  safety_note: "Drive gently and get it checked this week.",
  causes: [
    {
      name: "Worn front pads",
      likelihood: "High",
      detail: "Grinding when braking points to the pads.",
      check: "Look at the pads through the wheel.",
    },
    {
      name: "Scored brake disc",
      likelihood: "Medium",
      detail: "Metal on metal scratches the disc.",
      check: "Feel the disc for grooves.",
    },
  ],
  diy: {
    verdict: "maybe",
    difficulty: "Moderate",
    summary: "You need a jack and basic tools.",
    steps: ["Take the wheel off", "Swap the pads"],
  },
  costs: [
    { repair: "Front brake pads", low: 120, high: 250, note: "Parts and labor" },
  ],
  cost_note: "Prices vary by region and shop.",
};

const REPORT = {
  tell_the_shop: "It grinds from the front left when I brake.",
  quote_check: {
    verdict: "high",
    summary: "The pads cost more than usual.",
    items: [
      {
        item: "Front brake pads",
        quoted: "$400",
        amount: 400,
        low: 120,
        high: 250,
        fits_problem: "yes",
        note: "Ask which brand they fit.",
      },
    ],
    stated_total: 0,
    missing: ["Warranty on the work"],
  },
  questions: [
    {
      question: "Can you show me the old pads?",
      good_answer: "Yes, before the repair.",
    },
  ],
  warning_signs: ["They won't put the price in writing"],
  before_paying: ["Ask for the old parts"],
};

function askAi({ messages, response_format }) {
  const last = messages.findLast((m) => m.role === "user").content;
  // A test writes this in its message to see what happens when the AI is down.
  if (last.includes("[AI DOWN]")) return { status: 500, body: { error: {} } };

  const schema = response_format?.json_schema?.name;
  let reply;
  if (schema === "diagnosis") {
    reply = {
      off_topic: false,
      title: "Grinding front brakes",
      category: "BRAKES",
      diagnosis: DIAGNOSIS,
    };
  } else if (schema === "shop_report") {
    reply = { not_a_quote: false, report: REPORT };
  } else {
    const answered = messages.filter((m) => m.role === "user").length;
    reply = {
      off_topic: false,
      title: null,
      category: null,
      content: QUESTIONS[answered - 1] ?? "Yes, change both front pads together.",
    };
  }
  return {
    body: {
      choices: [
        { finish_reason: "stop", message: { content: JSON.stringify(reply) } },
      ],
    },
  };
}

// ---- Paddle ----

const data = (value) => ({ body: { data: value } });
const notFound = {
  status: 404,
  body: {
    error: { type: "request_error", code: "entity_not_found", detail: "Not found" },
  },
};
const found = (map, id) => (map.has(id) ? data(map.get(id)) : notFound);

const subscriptionJson = ({ id, customerId, priceId, status }) => ({
  id,
  status,
  customer_id: customerId,
  canceled_at: null,
  paused_at: null,
  custom_data: null,
  scheduled_change: null,
  current_billing_period: {
    starts_at: new Date().toISOString(),
    ends_at: yearFromNow(),
  },
  management_urls: {
    cancel: "https://paddle.example/cancel",
    update_payment_method: "https://paddle.example/update-card",
  },
  items: [{ quantity: 1, price: { id: priceId, custom_data: null } }],
});

// Signed the way Paddle signs, so the API's own check runs too.
async function sendWebhook(eventType, payload) {
  const body = JSON.stringify({ event_type: eventType, data: payload });
  const ts = Math.floor(Date.now() / 1000);
  const h1 = createHmac("sha256", WEBHOOK_SECRET)
    .update(`${ts}:${body}`)
    .digest("hex");
  const res = await fetch(`${BACKEND_URL}/pay/webhooks/paddle_billing`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Paddle-Signature": `ts=${ts};h1=${h1}`,
    },
    body,
  });
  if (!res.ok) throw new Error(`Webhook refused: ${res.status}`);
}

// ---- Routes ----

const routes = [
  ["GET", "/health", () => ({ body: { ok: true } })],

  ["POST", "/v1/chat/completions", ({ body }) => askAi(body)],

  ["POST", "/emails", ({ body }) => {
    emails.push(body);
    return { body: {} };
  }],
  ["GET", "/emails", ({ query }) => ({
    body: emails.filter((email) => email.to === query.get("to")),
  })],

  ["GET", "/customers", ({ query }) =>
    data([...customers.values()].filter((c) => c.email === query.get("email")))],
  ["POST", "/customers", ({ body }) => {
    const customer = { id: newId("ctm"), ...body };
    customers.set(customer.id, customer);
    return data(customer);
  }],
  ["GET", "/customers/:id", ({ id }) => found(customers, id)],

  ["POST", "/transactions", ({ body }) => {
    const transaction = {
      id: newId("txn"),
      status: "ready",
      subscription_id: null,
      customer_id: body.customer_id,
      items: body.items.map((item) => ({ price: { id: item.price_id } })),
    };
    transactions.set(transaction.id, transaction);
    return data(transaction);
  }],
  ["GET", "/transactions/:id", ({ id }) => found(transactions, id)],

  ["GET", "/subscriptions/:id", ({ id }) => found(subscriptions, id)],
  ["POST", "/subscriptions/:id/cancel", ({ id, body }) => {
    const subscription = subscriptions.get(id);
    if (!subscription) return notFound;
    if (body.effective_from === "immediately") {
      subscription.status = "canceled";
    } else {
      subscription.scheduled_change = {
        action: "cancel",
        effective_at: subscription.current_billing_period.ends_at,
      };
    }
    return data(subscription);
  }],

  // What Paddle does when someone pays in its checkout.
  ["POST", "/test/pay-transaction", ({ body }) => {
    const transaction = transactions.get(body.transactionId);
    if (!transaction) return notFound;
    transaction.status = "completed";
    return data(transaction);
  }],
  ["POST", "/test/subscription", async ({ body }) => {
    const subscription = subscriptionJson({ id: newId("sub"), ...body });
    subscriptions.set(subscription.id, subscription);
    await sendWebhook("subscription.created", subscription);
    return data(subscription);
  }],
];

function match(method, path) {
  for (const [routeMethod, pattern, handler] of routes) {
    const regex = new RegExp(`^${pattern.replace(":id", "(?<id>[^/]+)")}$`);
    const result = method === routeMethod && regex.exec(path);
    if (result) return { handler, id: result.groups?.id };
  }
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  let answer;
  try {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    const route = match(req.method, url.pathname);
    if (!route) console.error(`No fake for ${req.method} ${url.pathname}`);
    answer = route
      ? await route.handler({
          id: route.id,
          query: url.searchParams,
          body: raw ? JSON.parse(raw) : {},
        })
      : notFound;
  } catch (error) {
    console.error(error);
    answer = { status: 500, body: { error: String(error) } };
  }
  res.writeHead(answer.status ?? 200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(answer.body));
}).listen(Number(PORT));
