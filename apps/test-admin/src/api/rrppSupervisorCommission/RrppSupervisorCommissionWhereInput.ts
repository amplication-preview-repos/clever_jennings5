import { DecimalFilter } from "../../util/DecimalFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanFilter } from "../../util/BooleanFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type RrppSupervisorCommissionWhereInput = {
  commissionType?: "fixed" | "percentage";
  commissionValue?: DecimalFilter;
  createdAt?: DateTimeFilter;
  id?: StringFilter;
  isActive?: BooleanFilter;
  promoter?: PromoterWhereUniqueInput;
  subordinate?: RrppWhereUniqueInput;
  supervisor?: RrppWhereUniqueInput;
  ticketType?: TicketTypeWhereUniqueInput;
};
