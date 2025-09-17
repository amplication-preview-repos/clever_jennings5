import { PurchaseWhereUniqueInput } from "../purchase/PurchaseWhereUniqueInput";
import { Decimal } from "decimal.js";

export type PurchaseCancellationCreateInput = {
  purchase: PurchaseWhereUniqueInput;
  refundAmount: Decimal;
};
