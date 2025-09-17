import { Entry } from "../entry/Entry";
import { Decimal } from "decimal.js";
import { Purchase } from "../purchase/Purchase";

export type TicketEntry = {
  entry?: Entry;
  id: string;
  pricePaid: Decimal;
  purchase?: Purchase;
};
