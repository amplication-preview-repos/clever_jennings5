import { DateTimeFilter } from "../../util/DateTimeFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { DecimalFilter } from "../../util/DecimalFilter";

export type EventCancellationWhereInput = {
  createdAt?: DateTimeFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  refundPercentage?: DecimalFilter;
  refundType?: "full" | "partial" | "none";
};
