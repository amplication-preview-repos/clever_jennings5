import { Decimal } from "decimal.js";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type PriceTierUpdateInput = {
  endDate?: Date | null;
  name?: string;
  price?: Decimal;
  quantityFrom?: number;
  quantityTo?: number | null;
  startDate?: Date | null;
  status?: "active" | "inactive";
  ticketType?: TicketTypeWhereUniqueInput;
};
