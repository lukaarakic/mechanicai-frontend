export const CATEGORIES = [
  "SUSPENSION",
  "ENGINE",
  "BRAKES",
  "TRANSMISSION",
  "STEERING",
  "BATTERY",
  "FUEL_SYSTEM",
  "COOLING",
  "ELECTRICAL",
  "EXHAUST",
  "TIRES",
  "SENSORS",
  "UNKNOWN",
] as const;

export const categoryStyles: Record<DiagnosticCategory, string> = {
  SUSPENSION: "rounded-sm border border-rule bg-paper text-ink-muted",
  ENGINE: "rounded-sm border border-rule bg-paper text-ink-muted",
  BRAKES: "rounded-sm border border-rule bg-paper text-ink-muted",
  TRANSMISSION: "rounded-sm border border-rule bg-paper text-ink-muted",
  STEERING: "rounded-sm border border-rule bg-paper text-ink-muted",
  BATTERY: "rounded-sm border border-rule bg-paper text-ink-muted",
  FUEL_SYSTEM: "rounded-sm border border-rule bg-paper text-ink-muted",
  COOLING: "rounded-sm border border-rule bg-paper text-ink-muted",
  ELECTRICAL: "rounded-sm border border-rule bg-paper text-ink-muted",
  EXHAUST: "rounded-sm border border-rule bg-paper text-ink-muted",
  TIRES: "rounded-sm border border-rule bg-paper text-ink-muted",
  SENSORS: "rounded-sm border border-rule bg-paper text-ink-muted",
  UNKNOWN: "rounded-sm border border-rule bg-paper text-ink-muted",
};

export const categoryLabels: Record<DiagnosticCategory, string> = {
  SUSPENSION: "Suspension Issue",
  ENGINE: "Engine Issue",
  BRAKES: "Brake Issue",
  TRANSMISSION: "Transmission Issue",
  STEERING: "Steering Issue",
  BATTERY: "Battery Issue",
  FUEL_SYSTEM: "Fuel System Issue",
  COOLING: "Cooling Issue",
  ELECTRICAL: "Electrical Issue",
  EXHAUST: "Exhaust Issue",
  TIRES: "Tire/Wheel Issue",
  SENSORS: "Sensor Issue",
  UNKNOWN: "Unknown Issue",
};

export type DiagnosticCategory = (typeof CATEGORIES)[number];

export function isValidCategory(input: string): input is DiagnosticCategory {
  return CATEGORIES.includes(input as DiagnosticCategory);
}
