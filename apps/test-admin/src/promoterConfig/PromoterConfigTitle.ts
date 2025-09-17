import { PromoterConfig as TPromoterConfig } from "../api/promoterConfig/PromoterConfig";

export const PROMOTERCONFIG_TITLE_FIELD = "defaultCurrency";

export const PromoterConfigTitle = (record: TPromoterConfig): string => {
  return record.defaultCurrency?.toString() || String(record.id);
};
