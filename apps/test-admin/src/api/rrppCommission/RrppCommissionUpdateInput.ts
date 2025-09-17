import { Decimal } from "decimal.js";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type RrppCommissionUpdateInput = {
  commissionType?: "fixed" | "percentage";
  commissionValue?: Decimal;
  promoter?: PromoterWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
  ticketType?: TicketTypeWhereUniqueInput;
};
