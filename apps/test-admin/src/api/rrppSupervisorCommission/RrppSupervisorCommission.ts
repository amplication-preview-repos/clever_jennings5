import { Decimal } from "decimal.js";
import { Promoter } from "../promoter/Promoter";
import { Rrpp } from "../rrpp/Rrpp";
import { TicketType } from "../ticketType/TicketType";

export type RrppSupervisorCommission = {
  commissionType?: "fixed" | "percentage";
  commissionValue: Decimal;
  createdAt: Date;
  id: string;
  isActive: boolean;
  promoter?: Promoter;
  subordinate?: Rrpp;
  supervisor?: Rrpp;
  ticketType?: TicketType;
};
