import { DateTimeFilter } from "../../util/DateTimeFilter";
import { IntFilter } from "../../util/IntFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { RrppRewardConfigWhereUniqueInput } from "../rrppRewardConfig/RrppRewardConfigWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type RrppRewardEarnedWhereInput = {
  createdAt?: DateTimeFilter;
  earnedAt?: DateTimeFilter;
  earnedQuantity?: IntFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  redeemedQuantity?: IntFilter;
  rewardConfig?: RrppRewardConfigWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
  status?: "earned" | "redeemed" | "expired";
  validatedAt?: DateTimeNullableFilter;
};
