import { SortOrder } from "../../util/SortOrder";

export type InvitationEntryOrderByInput = {
  entryId?: SortOrder;
  id?: SortOrder;
  invitationConfigId?: SortOrder;
  inviterEmail?: SortOrder;
  redeemedAt?: SortOrder;
  sentAt?: SortOrder;
};
