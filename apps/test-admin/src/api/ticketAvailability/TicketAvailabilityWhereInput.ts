import { IntFilter } from "../../util/IntFilter";
import { StringFilter } from "../../util/StringFilter";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";
import { DateTimeFilter } from "../../util/DateTimeFilter";

export type TicketAvailabilityWhereInput = {
  available?: IntFilter;
  id?: StringFilter;
  reserved?: IntFilter;
  sold?: IntFilter;
  ticketType?: TicketTypeWhereUniqueInput;
  updatedAt?: DateTimeFilter;
};
