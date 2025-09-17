import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { Decimal } from "decimal.js";

export type EventCancellationCreateInput = {
  event: EventWhereUniqueInput;
  refundPercentage: Decimal;
  refundType: "full" | "partial" | "none";
};
