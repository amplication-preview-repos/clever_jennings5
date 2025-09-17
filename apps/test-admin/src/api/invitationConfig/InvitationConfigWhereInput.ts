import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { InvitationEntryListRelationFilter } from "../invitationEntry/InvitationEntryListRelationFilter";
import { IntFilter } from "../../util/IntFilter";
import { BooleanFilter } from "../../util/BooleanFilter";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type InvitationConfigWhereInput = {
  createdAt?: DateTimeFilter;
  description?: StringNullableFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  invitationEntries?: InvitationEntryListRelationFilter;
  maxInvitations?: IntFilter;
  name?: StringFilter;
  requiresApproval?: BooleanFilter;
  status?: "active" | "inactive";
  ticketType?: TicketTypeWhereUniqueInput;
  validFrom?: DateTimeNullableFilter;
  validUntil?: DateTimeNullableFilter;
};
