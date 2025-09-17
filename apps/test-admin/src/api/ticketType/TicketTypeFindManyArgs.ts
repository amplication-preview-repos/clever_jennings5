import { TicketTypeWhereInput } from "./TicketTypeWhereInput";
import { TicketTypeOrderByInput } from "./TicketTypeOrderByInput";

export type TicketTypeFindManyArgs = {
  where?: TicketTypeWhereInput;
  orderBy?: Array<TicketTypeOrderByInput>;
  skip?: number;
  take?: number;
};
