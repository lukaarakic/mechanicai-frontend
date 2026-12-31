const SYMBOLS: Record<string, string> = { USD: "$", EUR: "€", GBP: "£" };

// "€1,200", or "1,200 RSD" for a currency without a symbol everyone knows.
export const money = (amount: number, currency = "USD") => {
  const number = amount.toLocaleString("en-US");
  const symbol = SYMBOLS[currency];
  return symbol ? `${symbol}${number}` : `${number} ${currency}`;
};

// "€100 – €200", or "9,000 – 18,000 RSD".
export const moneyRange = (
  { low, high }: { low: number; high: number },
  currency = "USD",
) =>
  SYMBOLS[currency]
    ? `${money(low, currency)} – ${money(high, currency)}`
    : `${low.toLocaleString("en-US")} – ${money(high, currency)}`;
