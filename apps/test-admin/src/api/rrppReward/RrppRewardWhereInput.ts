import { RrppRewardConfigWhereUniqueInput } from "../rrppRewardConfig/RrppRewardConfigWhereUniqueInput";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { IntFilter } from "../../util/IntFilter";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type RrppRewardWhereInput = {
  configField?: RrppRewardConfigWhereUniqueInput;
  createdAt?: DateTimeFilter;
  earnedAt?: DateTimeFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  quantity?: IntFilter;
  redeemedQuantity?: IntFilter;
  rrpp?: RrppWhereUniqueInput;
  status?: "earned" | "redeemed" | "expired";
  validatedAt?: DateTimeNullableFilter;
};
