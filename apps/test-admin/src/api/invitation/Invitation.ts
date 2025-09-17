import { Event } from "../event/Event";
import { TicketType } from "../ticketType/TicketType";

export type Invitation = {
  attendeeName: string | null;
  code: string;
  createdAt: Date;
  email: string;
  event?: Event;
  id: string;
  redeemedAt: Date | null;
  sentAt: Date | null;
  status?: "pending" | "sent" | "redeemed" | "expired" | "cancelled";
  ticketType?: TicketType;
};
