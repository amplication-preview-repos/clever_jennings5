import { TicketTypeWhereUniqueInput } from "../ticketType/TicketTypeWhereUniqueInput";

export type TicketAvailabilityUpdateInput = {
  available?: number;
  reserved?: number;
  sold?: number;
  ticketType?: TicketTypeWhereUniqueInput;
};
