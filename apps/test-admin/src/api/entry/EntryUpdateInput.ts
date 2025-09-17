import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { InvitationEntryWhereUniqueInput } from "../invitationEntry/InvitationEntryWhereUniqueInput";
import { TicketEntryWhereUniqueInput } from "../ticketEntry/TicketEntryWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type EntryUpdateInput = {
  attendeeDni?: string | null;
  attendeeEmail?: string | null;
  attendeeFirstName?: string | null;
  attendeeLastName?: string | null;
  entryCode?: string;
  entryType?: "paid_online" | "paid_physical" | "invitation" | "complimentary";
  event?: EventWhereUniqueInput;
  invitationEntry?: InvitationEntryWhereUniqueInput | null;
  isValidated?: boolean;
  qrCode?: string | null;
  status?: "active" | "cancelled" | "refunded" | "expired" | "redeemed";
  ticketEntry?: TicketEntryWhereUniqueInput | null;
  ticketType?: TicketTypeWhereUniqueInput;
  validatedAt?: Date | null;
};
