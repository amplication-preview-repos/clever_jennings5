import { Decimal } from "decimal.js";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type RrppCommissionCreateInput = {
  commissionType: "fixed" | "percentage";
  commissionValue: Decimal;
  promoter: PromoterWhereUniqueInput;
  rrpp: RrppWhereUniqueInput;
  ticketType: TicketTypeWhereUniqueInput;
};
