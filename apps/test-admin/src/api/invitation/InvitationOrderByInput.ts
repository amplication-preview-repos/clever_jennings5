import { SortOrder } from "../../util/SortOrder";

export type InvitationOrderByInput = {
  attendeeName?: SortOrder;
  code?: SortOrder;
  createdAt?: SortOrder;
  email?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  redeemedAt?: SortOrder;
  sentAt?: SortOrder;
  status?: SortOrder;
  ticketTypeId?: SortOrder;
};
