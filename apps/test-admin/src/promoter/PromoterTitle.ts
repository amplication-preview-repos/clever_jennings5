import { Promoter as TPromoter } from "../api/promoter/Promoter";

export const PROMOTER_TITLE_FIELD = "legalName";

export const PromoterTitle = (record: TPromoter): string => {
  return record.legalName?.toString() || String(record.id);
};
