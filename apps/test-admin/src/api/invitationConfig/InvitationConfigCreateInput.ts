import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { InvitationEntryCreateNestedManyWithoutInvitationConfigsInput } from "./InvitationEntryCreateNestedManyWithoutInvitationConfigsInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type InvitationConfigCreateInput = {
  description?: string | null;
  event: EventWhereUniqueInput;
  invitationEntries?: InvitationEntryCreateNestedManyWithoutInvitationConfigsInput;
  maxInvitations: number;
  name: string;
  requiresApproval: boolean;
  status: "active" | "inactive";
  ticketType: TicketTypeWhereUniqueInput;
  validFrom?: Date | null;
  validUntil?: Date | null;
};
