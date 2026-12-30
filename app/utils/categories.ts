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
