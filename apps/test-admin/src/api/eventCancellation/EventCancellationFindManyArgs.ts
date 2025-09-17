import { EventCancellationWhereInput } from "./EventCancellationWhereInput";
import { EventCancellationOrderByInput } from "./EventCancellationOrderByInput";

export type EventCancellationFindManyArgs = {
  where?: EventCancellationWhereInput;
  orderBy?: Array<EventCancellationOrderByInput>;
  skip?: number;
  take?: number;
};
