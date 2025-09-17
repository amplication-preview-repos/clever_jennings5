import { EntryWhereUniqueInput } from "../entry/EntryWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { DecimalFilter } from "../../util/DecimalFilter";
import { PurchaseWhereUniqueInput } from "../purchase/PurchaseWhereUniqueInput";

export type TicketEntryWhereInput = {
  entry?: EntryWhereUniqueInput;
  id?: StringFilter;
  pricePaid?: DecimalFilter;
  purchase?: PurchaseWhereUniqueInput;
};
