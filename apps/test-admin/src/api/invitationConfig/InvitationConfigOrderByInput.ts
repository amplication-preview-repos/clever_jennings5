import { SortOrder } from "../../util/SortOrder";

export type InvitationConfigOrderByInput = {
  createdAt?: SortOrder;
  description?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  maxInvitations?: SortOrder;
  name?: SortOrder;
  requiresApproval?: SortOrder;
  status?: SortOrder;
  ticketTypeId?: SortOrder;
  validFrom?: SortOrder;
  validUntil?: SortOrder;
};
