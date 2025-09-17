import { Decimal } from "decimal.js";
import { Rrpp } from "../rrpp/Rrpp";

export type RrppLiquidation = {
  createdAt: Date;
  id: string;
  liquidationType?: "direct" | "supervised";
  netAmountToPay: Decimal;
  periodEnd: Date;
  periodStart: Date;
  processedAt: Date | null;
  reference: string;
  rrpp?: Rrpp;
  supervisor?: Rrpp | null;
  totalCommissionAmount: Decimal;
  totalSalesAmount: Decimal;
};
