import { Purchase } from "../purchase/Purchase";
import { Decimal } from "decimal.js";

export type PurchaseCancellation = {
  createdAt: Date;
  id: string;
  purchase?: Purchase;
  refundAmount: Decimal;
};
