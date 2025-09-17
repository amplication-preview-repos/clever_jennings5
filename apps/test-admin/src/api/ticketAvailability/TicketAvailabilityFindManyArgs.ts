import { TicketAvailabilityWhereInput } from "./TicketAvailabilityWhereInput";
import { TicketAvailabilityOrderByInput } from "./TicketAvailabilityOrderByInput";

export type TicketAvailabilityFindManyArgs = {
  where?: TicketAvailabilityWhereInput;
  orderBy?: Array<TicketAvailabilityOrderByInput>;
  skip?: number;
  take?: number;
};
