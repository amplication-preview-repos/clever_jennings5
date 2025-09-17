import { SortOrder } from "../../util/SortOrder";

export type EventCancellationOrderByInput = {
  createdAt?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  refundPercentage?: SortOrder;
  refundType?: SortOrder;
};
