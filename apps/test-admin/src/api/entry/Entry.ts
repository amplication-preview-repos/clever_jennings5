import { Event } from "../event/Event";
import { InvitationEntry } from "../invitationEntry/InvitationEntry";
import { TicketEntry } from "../ticketEntry/TicketEntry";
import { TicketType } from "../ticketType/TicketType";

export type Entry = {
  attendeeDni: string | null;
  attendeeEmail: string | null;
  attendeeFirstName: string | null;
  attendeeLastName: string | null;
  createdAt: Date;
  entryCode: string;
  entryType?: "paid_online" | "paid_physical" | "invitation" | "complimentary";
  event?: Event;
  id: string;
  invitationEntry?: InvitationEntry | null;
  isValidated: boolean;
  qrCode: string | null;
  status?: "active" | "cancelled" | "refunded" | "expired" | "redeemed";
  ticketEntry?: TicketEntry | null;
  ticketType?: TicketType;
  updatedAt: Date;
  validatedAt: Date | null;
};
