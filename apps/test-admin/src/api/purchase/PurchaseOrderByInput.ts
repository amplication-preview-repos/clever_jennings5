import { SortOrder } from "../../util/SortOrder";

export type PurchaseOrderByInput = {
  cancellationId?: SortOrder;
  commissionAmount?: SortOrder;
  createdAt?: SortOrder;
  customerId?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  liquidationStatus?: SortOrder;
  paymentMethod?: SortOrder;
  paymentStatus?: SortOrder;
  promoterId?: SortOrder;
  purchaseType?: SortOrder;
  reference?: SortOrder;
  rrppId?: SortOrder;
  totalAmount?: SortOrder;
  updatedAt?: SortOrder;
};
