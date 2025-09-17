import { SortOrder } from "../../util/SortOrder";

export type TicketEntryOrderByInput = {
  entryId?: SortOrder;
  id?: SortOrder;
  pricePaid?: SortOrder;
  purchaseId?: SortOrder;
};
