import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppEventWhereInput = {
  canGenerateReferralsOverride?: BooleanNullableFilter;
  canSellPhysicalOverride?: BooleanNullableFilter;
  createdAt?: DateTimeFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  rrpp?: RrppWhereUniqueInput;
  status?: "active" | "inactive";
};
