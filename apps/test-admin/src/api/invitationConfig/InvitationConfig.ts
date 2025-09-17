import { Event } from "../event/Event";
import { InvitationEntry } from "../invitationEntry/InvitationEntry";
import { TicketType } from "../ticketType/TicketType";

export type InvitationConfig = {
  createdAt: Date;
  description: string | null;
  event?: Event;
  id: string;
  invitationEntries?: Array<InvitationEntry>;
  maxInvitations: number;
  name: string;
  requiresApproval: boolean;
  status?: "active" | "inactive";
  ticketType?: TicketType;
  validFrom: Date | null;
  validUntil: Date | null;
};
