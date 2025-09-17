import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { IntFilter } from "../../util/IntFilter";
import { BooleanFilter } from "../../util/BooleanFilter";
import { RrppRewardListRelationFilter } from "../rrppReward/RrppRewardListRelationFilter";
import { RrppRewardEarnedListRelationFilter } from "../rrppRewardEarned/RrppRewardEarnedListRelationFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type RrppRewardConfigWhereInput = {
  createdAt?: DateTimeFilter;
  description?: StringFilter;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  maxQuantity?: IntFilter;
  minSalesRequired?: IntFilter;
  requiresApproval?: BooleanFilter;
  rewardType?:
    | "free_ticket"
    | "discount"
    | "vip_access"
    | "merchandise"
    | "other";
  rewardValue?: IntFilter;
  rewards?: RrppRewardListRelationFilter;
  rewardsEarned?: RrppRewardEarnedListRelationFilter;
  status?: "active" | "inactive";
  validFrom?: DateTimeNullableFilter;
  validUntil?: DateTimeNullableFilter;
};
