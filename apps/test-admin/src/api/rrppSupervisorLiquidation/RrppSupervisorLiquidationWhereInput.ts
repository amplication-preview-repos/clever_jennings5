import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { DecimalFilter } from "../../util/DecimalFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppSupervisorLiquidationWhereInput = {
  createdAt?: DateTimeFilter;
  id?: StringFilter;
  netAmountToPay?: DecimalFilter;
  periodEnd?: DateTimeFilter;
  periodStart?: DateTimeFilter;
  processedAt?: DateTimeNullableFilter;
  reference?: StringFilter;
  status?: "pending" | "processed" | "cancelled";
  supervisor?: RrppWhereUniqueInput;
  totalSubordinateSales?: DecimalFilter;
  totalSupervisorCommission?: DecimalFilter;
};
