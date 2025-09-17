import { StringNullableFilter } from "../../util/StringNullableFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { InvitationEntryWhereUniqueInput } from "../invitationEntry/InvitationEntryWhereUniqueInput";
import { BooleanFilter } from "../../util/BooleanFilter";
import { TicketEntryWhereUniqueInput } from "../ticketEntry/TicketEntryWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type EntryWhereInput = {
  attendeeDni?: StringNullableFilter;
  attendeeEmail?: StringNullableFilter;
  attendeeFirstName?: StringNullableFilter;
  attendeeLastName?: StringNullableFilter;
  createdAt?: DateTimeFilter;
  entryCode?: StringFilter;
  entryType?: "paid_online" | "paid_physical" | "invitation" | "complimentary";
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  invitationEntry?: InvitationEntryWhereUniqueInput;
  isValidated?: BooleanFilter;
  qrCode?: StringNullableFilter;
  status?: "active" | "cancelled" | "refunded" | "expired" | "redeemed";
  ticketEntry?: TicketEntryWhereUniqueInput;
  ticketType?: TicketTypeWhereUniqueInput;
  updatedAt?: DateTimeFilter;
  validatedAt?: DateTimeNullableFilter;
};
