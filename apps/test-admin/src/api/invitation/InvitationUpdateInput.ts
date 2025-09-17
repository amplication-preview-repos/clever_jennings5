import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type InvitationUpdateInput = {
  attendeeName?: string | null;
  code?: string;
  email?: string;
  event?: EventWhereUniqueInput;
  redeemedAt?: Date | null;
  sentAt?: Date | null;
  status?: "pending" | "sent" | "redeemed" | "expired" | "cancelled";
  ticketType?: TicketTypeWhereUniqueInput;
};
