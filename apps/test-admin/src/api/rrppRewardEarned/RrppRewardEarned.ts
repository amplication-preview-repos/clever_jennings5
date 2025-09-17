import { Event } from "../event/Event";
import { RrppRewardConfig } from "../rrppRewardConfig/RrppRewardConfig";
import { Rrpp } from "../rrpp/Rrpp";

export type RrppRewardEarned = {
  createdAt: Date;
  earnedAt: Date;
  earnedQuantity: number;
  event?: Event;
  id: string;
  redeemedQuantity: number;
  rewardConfig?: RrppRewardConfig;
  rrpp?: Rrpp;
  status?: "earned" | "redeemed" | "expired";
  validatedAt: Date | null;
};
