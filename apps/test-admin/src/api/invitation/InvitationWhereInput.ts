import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type InvitationWhereInput = {
  attendeeName?: StringNullableFilter;
  code?: StringFilter;
  createdAt?: DateTimeFilter;
  email?: StringFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  redeemedAt?: DateTimeNullableFilter;
  sentAt?: DateTimeNullableFilter;
  status?: "pending" | "sent" | "redeemed" | "expired" | "cancelled";
  ticketType?: TicketTypeWhereUniqueInput;
};
