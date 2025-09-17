import { TicketType } from "../ticketType/TicketType";

export type TicketAvailability = {
  available: number;
  id: string;
  reserved: number;
  sold: number;
  ticketType?: TicketType;
  updatedAt: Date;
};
