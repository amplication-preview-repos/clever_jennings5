import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { RrppRewardConfigWhereUniqueInput } from "../rrppRewardConfig/RrppRewardConfigWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppRewardEarnedUpdateInput = {
  earnedQuantity?: number;
  event?: EventWhereUniqueInput;
  redeemedQuantity?: number;
  rewardConfig?: RrppRewardConfigWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
  status?: "earned" | "redeemed" | "expired";
  validatedAt?: Date | null;
};
