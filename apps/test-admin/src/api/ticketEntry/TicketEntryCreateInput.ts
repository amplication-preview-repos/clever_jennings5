import { EntryWhereUniqueInput } from "../entry/EntryWhereUniqueInput";
import { Decimal } from "decimal.js";
import { PurchaseWhereUniqueInput } from "../purchase/PurchaseWhereUniqueInput";

export type TicketEntryCreateInput = {
  entry: EntryWhereUniqueInput;
  pricePaid: Decimal;
  purchase: PurchaseWhereUniqueInput;
};
