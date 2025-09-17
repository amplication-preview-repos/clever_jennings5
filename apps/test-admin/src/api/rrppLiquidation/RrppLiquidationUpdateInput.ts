import { Decimal } from "decimal.js";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppLiquidationUpdateInput = {
  liquidationType?: "direct" | "supervised";
  netAmountToPay?: Decimal;
  periodEnd?: Date;
  periodStart?: Date;
  processedAt?: Date | null;
  reference?: string;
  rrpp?: RrppWhereUniqueInput;
  supervisor?: RrppWhereUniqueInput | null;
  totalCommissionAmount?: Decimal;
  totalSalesAmount?: Decimal;
};
