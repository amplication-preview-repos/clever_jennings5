import { Decimal } from "decimal.js";
import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type PriceTierCreateInput = {
  endDate?: Date | null;
  name: string;
  price: Decimal;
  quantityFrom: number;
  quantityTo?: number | null;
  startDate?: Date | null;
  status: "active" | "inactive";
  ticketType: TicketTypeWhereUniqueInput;
};
