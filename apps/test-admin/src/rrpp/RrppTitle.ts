import { Rrpp as TRrpp } from "../api/rrpp/Rrpp";

export const RRPP_TITLE_FIELD = "firstName";

export const RrppTitle = (record: TRrpp): string => {
  return record.firstName?.toString() || String(record.id);
};
