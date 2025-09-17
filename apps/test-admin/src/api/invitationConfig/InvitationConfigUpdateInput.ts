import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { InvitationEntryUpdateManyWithoutInvitationConfigsInput } from "./InvitationEntryUpdateManyWithoutInvitationConfigsInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type InvitationConfigUpdateInput = {
  description?: string | null;
  event?: EventWhereUniqueInput;
  invitationEntries?: InvitationEntryUpdateManyWithoutInvitationConfigsInput;
  maxInvitations?: number;
  name?: string;
  requiresApproval?: boolean;
  status?: "active" | "inactive";
  ticketType?: TicketTypeWhereUniqueInput;
  validFrom?: Date | null;
  validUntil?: Date | null;
};
