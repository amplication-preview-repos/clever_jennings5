import { PriceTier as TPriceTier } from "../api/priceTier/PriceTier";

export const PRICETIER_TITLE_FIELD = "name";

export const PriceTierTitle = (record: TPriceTier): string => {
  return record.name?.toString() || String(record.id);
};
