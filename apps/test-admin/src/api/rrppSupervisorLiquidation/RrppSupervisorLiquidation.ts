import { Decimal } from "decimal.js";
import { Rrpp } from "../rrpp/Rrpp";

export type RrppSupervisorLiquidation = {
  createdAt: Date;
  id: string;
  netAmountToPay: Decimal;
  periodEnd: Date;
  periodStart: Date;
  processedAt: Date | null;
  reference: string;
  status?: "pending" | "processed" | "cancelled";
  supervisor?: Rrpp;
  totalSubordinateSales: Decimal;
  totalSupervisorCommission: Decimal;
};
