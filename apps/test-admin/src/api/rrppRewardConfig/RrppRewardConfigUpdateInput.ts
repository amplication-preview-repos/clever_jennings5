import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { RrppRewardUpdateManyWithoutRrppRewardConfigsInput } from "./RrppRewardUpdateManyWithoutRrppRewardConfigsInput";
import { RrppRewardEarnedUpdateManyWithoutRrppRewardConfigsInput } from "./RrppRewardEarnedUpdateManyWithoutRrppRewardConfigsInput";

export type RrppRewardConfigUpdateInput = {
  description?: string;
  event?: EventWhereUniqueInput;
  maxQuantity?: number;
  minSalesRequired?: number;
  requiresApproval?: boolean;
  rewardType?:
    | "free_ticket"
    | "discount"
    | "vip_access"
    | "merchandise"
    | "other";
  rewardValue?: number;
  rewards?: RrppRewardUpdateManyWithoutRrppRewardConfigsInput;
  rewardsEarned?: RrppRewardEarnedUpdateManyWithoutRrppRewardConfigsInput;
  status?: "active" | "inactive";
  validFrom?: Date | null;
  validUntil?: Date | null;
};
