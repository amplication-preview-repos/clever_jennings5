import { Event } from "../event/Event";
import { RrppReward } from "../rrppReward/RrppReward";
import { RrppRewardEarned } from "../rrppRewardEarned/RrppRewardEarned";

export type RrppRewardConfig = {
  createdAt: Date;
  description: string;
  event?: Event;
  id: string;
  maxQuantity: number;
  minSalesRequired: number;
  requiresApproval: boolean;
  rewardType?:
    | "free_ticket"
    | "discount"
    | "vip_access"
    | "merchandise"
    | "other";
  rewardValue: number;
  rewards?: Array<RrppReward>;
  rewardsEarned?: Array<RrppRewardEarned>;
  status?: "active" | "inactive";
  validFrom: Date | null;
  validUntil: Date | null;
};
