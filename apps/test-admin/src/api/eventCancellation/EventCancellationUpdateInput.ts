import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { Decimal } from "decimal.js";

export type EventCancellationUpdateInput = {
  event?: EventWhereUniqueInput;
  refundPercentage?: Decimal;
  refundType?: "full" | "partial" | "none";
};
