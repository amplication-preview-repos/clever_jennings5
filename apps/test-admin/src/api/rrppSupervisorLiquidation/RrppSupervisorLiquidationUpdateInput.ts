import { Decimal } from "decimal.js";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppSupervisorLiquidationUpdateInput = {
  netAmountToPay?: Decimal;
  periodEnd?: Date;
  periodStart?: Date;
  processedAt?: Date | null;
  reference?: string;
  status?: "pending" | "processed" | "cancelled";
  supervisor?: RrppWhereUniqueInput;
  totalSubordinateSales?: Decimal;
  totalSupervisorCommission?: Decimal;
};
