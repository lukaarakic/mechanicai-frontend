import type { BodyType } from "./car";
import type { Diagnosis } from "./chat";

export const HISTORY_PAGE_SIZE = 12;

export type ChatSummary = {
  id: string;
  created_at: string;
  title: string | null;
  category: string | null;
  // null while there is no diagnosis.
  drive_safety?: Diagnosis["drive_safety"] | null;
  car: {
    id: string;
    make: string;
    model: string;
    year: number;
    size: number | null;
    power: number | null;
    body_type?: BodyType | null;
  } | null;
};
