import { DecimalFilter } from "../../util/DecimalFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type RrppCommissionWhereInput = {
  commissionType?: "fixed" | "percentage";
  commissionValue?: DecimalFilter;
  createdAt?: DateTimeFilter;
  id?: StringFilter;
  promoter?: PromoterWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
  ticketType?: TicketTypeWhereUniqueInput;
};
