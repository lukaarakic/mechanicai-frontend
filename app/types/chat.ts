import type { ReactNode } from "react";

// Mirrors DiagnosisReport in the backend (app/services/diagnosis_report.rb).
export type Diagnosis = {
  summary: string;
  vehicle: string;
  severity: "Low" | "Moderate" | "High" | "Critical";
  drive_safety: "safe" | "caution" | "stop";
  safety_note: string | null;
  causes: {
    name: string;
    likelihood: "High" | "Medium" | "Low";
    detail: string | null;
    check: string | null;
  }[];
  diy: {
    verdict: "yes" | "maybe" | "no";
    difficulty: "Easy" | "Moderate" | "Hard" | "Workshop only";
    summary: string | null;
    steps: string[];
  };
  // Where the prices are for. Missing in diagnoses from before 2027, which are
  // in US dollars; country is null when the user didn't pick one.
  country?: string | null;
  currency?: string;
  costs: { repair: string; low: number; high: number; note: string | null }[];
  cost_note: string | null;
};

export type Message = {
  id: string;
  content: string;
  role: "user" | "assistant";
  // Set on the reply that diagnoses the problem; older chats only have content.
  diagnosis?: Diagnosis | null;
};

// "report": the Shop Report for this chat was bought.
export type ChatPlan = "free" | "report" | "pro";

export type ChatMessagesProps = {
  messages: Message[];
  // null when no limit is near.
  messagesRemaining: number | null;
  // Which limit messagesRemaining counts against.
  plan?: ChatPlan;
  user: {
    avatar: string | null;
    first_name: string | null;
  };
  sendMessage: (content: string) => Promise<SendMessageState>;
  // Shown right under the diagnosis.
  afterDiagnosis?: ReactNode;
  // Shown instead of the message box.
  footer?: ReactNode;
};

export type SendMessageState = {
  error: {
    content?: string;
    general?: string;
  } | null;
  limitReached?: boolean;
};
