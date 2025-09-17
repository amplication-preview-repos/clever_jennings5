import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type TicketAvailabilityCreateInput = {
  available: number;
  reserved: number;
  sold: number;
  ticketType: TicketTypeWhereUniqueInput;
};
