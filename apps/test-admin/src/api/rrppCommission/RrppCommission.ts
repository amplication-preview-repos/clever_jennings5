import { Decimal } from "decimal.js";
import { Promoter } from "../promoter/Promoter";
import { Rrpp } from "../rrpp/Rrpp";
import { TicketType } from "../ticketType/TicketType";

export type RrppCommission = {
  commissionType?: "fixed" | "percentage";
  commissionValue: Decimal;
  createdAt: Date;
  id: string;
  promoter?: Promoter;
  rrpp?: Rrpp;
  ticketType?: TicketType;
};
