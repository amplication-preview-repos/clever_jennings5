import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { DecimalFilter } from "../../util/DecimalFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppLiquidationWhereInput = {
  createdAt?: DateTimeFilter;
  id?: StringFilter;
  liquidationType?: "direct" | "supervised";
  netAmountToPay?: DecimalFilter;
  periodEnd?: DateTimeFilter;
  periodStart?: DateTimeFilter;
  processedAt?: DateTimeNullableFilter;
  reference?: StringFilter;
  rrpp?: RrppWhereUniqueInput;
  supervisor?: RrppWhereUniqueInput;
  totalCommissionAmount?: DecimalFilter;
  totalSalesAmount?: DecimalFilter;
};
