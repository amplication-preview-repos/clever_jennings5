import { TicketEntryWhereInput } from "./TicketEntryWhereInput";
import { TicketEntryOrderByInput } from "./TicketEntryOrderByInput";

export type TicketEntryFindManyArgs = {
  where?: TicketEntryWhereInput;
  orderBy?: Array<TicketEntryOrderByInput>;
  skip?: number;
  take?: number;
};
