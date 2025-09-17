import { SortOrder } from "../../util/SortOrder";

export type TicketTypeOrderByInput = {
  availabilityId?: SortOrder;
  basePrice?: SortOrder;
  createdAt?: SortOrder;
  description?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  isNominative?: SortOrder;
  maxPurchaseDate?: SortOrder;
  name?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
};
