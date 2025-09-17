import { Event } from "../event/Event";
import { Decimal } from "decimal.js";

export type EventCancellation = {
  createdAt: Date;
  event?: Event;
  id: string;
  refundPercentage: Decimal;
  refundType?: "full" | "partial" | "none";
};
