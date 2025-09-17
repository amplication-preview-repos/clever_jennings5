import { SortOrder } from "../../util/SortOrder";

export type TicketAvailabilityOrderByInput = {
  available?: SortOrder;
  id?: SortOrder;
  reserved?: SortOrder;
  sold?: SortOrder;
  ticketTypeId?: SortOrder;
  updatedAt?: SortOrder;
};
