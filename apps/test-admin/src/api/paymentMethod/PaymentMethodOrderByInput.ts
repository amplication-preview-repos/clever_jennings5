import { SortOrder } from "../../util/SortOrder";

export type PaymentMethodOrderByInput = {
  createdAt?: SortOrder;
  gatewayConfig?: SortOrder;
  gatewayType?: SortOrder;
  id?: SortOrder;
  isActive?: SortOrder;
  isDefault?: SortOrder;
  promoterId?: SortOrder;
};
