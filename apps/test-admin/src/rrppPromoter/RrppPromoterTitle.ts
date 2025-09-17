import { RrppPromoter as TRrppPromoter } from "../api/rrppPromoter/RrppPromoter";

export const RRPPPROMOTER_TITLE_FIELD = "id";

export const RrppPromoterTitle = (record: TRrppPromoter): string => {
  return record.id?.toString() || String(record.id);
};
