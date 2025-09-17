import { DateTimeFilter } from "../../util/DateTimeFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { DecimalFilter } from "../../util/DecimalFilter";
import { IntFilter } from "../../util/IntFilter";
import { IntNullableFilter } from "../../util/IntNullableFilter";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type PriceTierWhereInput = {
  createdAt?: DateTimeFilter;
  endDate?: DateTimeNullableFilter;
  id?: StringFilter;
  name?: StringFilter;
  price?: DecimalFilter;
  quantityFrom?: IntFilter;
  quantityTo?: IntNullableFilter;
  startDate?: DateTimeNullableFilter;
  status?: "active" | "inactive";
  ticketType?: TicketTypeWhereUniqueInput;
};
