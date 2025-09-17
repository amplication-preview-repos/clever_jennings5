import { PurchaseCancellation as TPurchaseCancellation } from "../api/purchaseCancellation/PurchaseCancellation";

export const PURCHASECANCELLATION_TITLE_FIELD = "id";

export const PurchaseCancellationTitle = (
  record: TPurchaseCancellation
): string => {
  return record.id?.toString() || String(record.id);
};
