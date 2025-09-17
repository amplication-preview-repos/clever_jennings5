import { SortOrder } from "../../util/SortOrder";

export type PriceTierOrderByInput = {
  createdAt?: SortOrder;
  endDate?: SortOrder;
  id?: SortOrder;
  name?: SortOrder;
  price?: SortOrder;
  quantityFrom?: SortOrder;
  quantityTo?: SortOrder;
  startDate?: SortOrder;
  status?: SortOrder;
  ticketTypeId?: SortOrder;
};
