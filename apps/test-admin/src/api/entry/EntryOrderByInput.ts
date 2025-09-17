import { SortOrder } from "../../util/SortOrder";

export type EntryOrderByInput = {
  attendeeDni?: SortOrder;
  attendeeEmail?: SortOrder;
  attendeeFirstName?: SortOrder;
  attendeeLastName?: SortOrder;
  createdAt?: SortOrder;
  entryCode?: SortOrder;
  entryType?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  invitationEntryId?: SortOrder;
  isValidated?: SortOrder;
  qrCode?: SortOrder;
  status?: SortOrder;
  ticketEntryId?: SortOrder;
  ticketTypeId?: SortOrder;
  updatedAt?: SortOrder;
  validatedAt?: SortOrder;
};
