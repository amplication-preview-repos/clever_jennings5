import { PurchaseWhereUniqueInput } from "../purchase/PurchaseWhereUniqueInput";
import { Decimal } from "decimal.js";

export type PurchaseCancellationUpdateInput = {
  purchase?: PurchaseWhereUniqueInput;
  refundAmount?: Decimal;
};
