import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { PurchaseWhereUniqueInput } from "../purchase/PurchaseWhereUniqueInput";
import { DecimalFilter } from "../../util/DecimalFilter";

export type PurchaseCancellationWhereInput = {
  createdAt?: DateTimeFilter;
  id?: StringFilter;
  purchase?: PurchaseWhereUniqueInput;
  refundAmount?: DecimalFilter;
};
