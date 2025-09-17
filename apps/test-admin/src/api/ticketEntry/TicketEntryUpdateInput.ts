import { EntryWhereUniqueInput } from "../entry/EntryWhereUniqueInput";
import { Decimal } from "decimal.js";
import { PurchaseWhereUniqueInput } from "../purchase/PurchaseWhereUniqueInput";

export type TicketEntryUpdateInput = {
  entry?: EntryWhereUniqueInput;
  pricePaid?: Decimal;
  purchase?: PurchaseWhereUniqueInput;
};
