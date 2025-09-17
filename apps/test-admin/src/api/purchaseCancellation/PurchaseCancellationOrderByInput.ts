import { SortOrder } from "../../util/SortOrder";

export type PurchaseCancellationOrderByInput = {
  createdAt?: SortOrder;
  id?: SortOrder;
  purchaseId?: SortOrder;
  refundAmount?: SortOrder;
};
