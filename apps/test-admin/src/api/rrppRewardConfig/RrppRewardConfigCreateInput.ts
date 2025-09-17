import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { RrppRewardCreateNestedManyWithoutRrppRewardConfigsInput } from "./RrppRewardCreateNestedManyWithoutRrppRewardConfigsInput";
import { RrppRewardEarnedCreateNestedManyWithoutRrppRewardConfigsInput } from "./RrppRewardEarnedCreateNestedManyWithoutRrppRewardConfigsInput";

export type RrppRewardConfigCreateInput = {
  description: string;
  event: EventWhereUniqueInput;
  maxQuantity: number;
  minSalesRequired: number;
  requiresApproval: boolean;
  rewardType:
    | "free_ticket"
    | "discount"
    | "vip_access"
    | "merchandise"
    | "other";
  rewardValue: number;
  rewards?: RrppRewardCreateNestedManyWithoutRrppRewardConfigsInput;
  rewardsEarned?: RrppRewardEarnedCreateNestedManyWithoutRrppRewardConfigsInput;
  status: "active" | "inactive";
  validFrom?: Date | null;
  validUntil?: Date | null;
};
