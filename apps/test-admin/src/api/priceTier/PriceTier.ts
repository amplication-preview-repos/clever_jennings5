import { Decimal } from "decimal.js";
import { TicketType } from "../ticketType/TicketType";

export type PriceTier = {
  createdAt: Date;
  endDate: Date | null;
  id: string;
  name: string;
  price: Decimal;
  quantityFrom: number;
  quantityTo: number | null;
  startDate: Date | null;
  status?: "active" | "inactive";
  ticketType?: TicketType;
};
