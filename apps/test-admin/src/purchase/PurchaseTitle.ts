import { Purchase as TPurchase } from "../api/purchase/Purchase";

export const PURCHASE_TITLE_FIELD = "reference";

export const PurchaseTitle = (record: TPurchase): string => {
  return record.reference?.toString() || String(record.id);
};
