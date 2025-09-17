import { SortOrder } from "../../util/SortOrder";

export type RrppCommissionOrderByInput = {
  commissionType?: SortOrder;
  commissionValue?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  promoterId?: SortOrder;
  rrppId?: SortOrder;
  ticketTypeId?: SortOrder;
};
