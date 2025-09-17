import { Decimal } from "decimal.js";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type RrppSupervisorCommissionUpdateInput = {
  commissionType?: "fixed" | "percentage";
  commissionValue?: Decimal;
  isActive?: boolean;
  promoter?: PromoterWhereUniqueInput;
  subordinate?: RrppWhereUniqueInput;
  supervisor?: RrppWhereUniqueInput;
  ticketType?: TicketTypeWhereUniqueInput;
};
