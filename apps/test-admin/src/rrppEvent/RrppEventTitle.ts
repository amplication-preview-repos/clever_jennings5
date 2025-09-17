import { RrppEvent as TRrppEvent } from "../api/rrppEvent/RrppEvent";

export const RRPPEVENT_TITLE_FIELD = "id";

export const RrppEventTitle = (record: TRrppEvent): string => {
  return record.id?.toString() || String(record.id);
};
