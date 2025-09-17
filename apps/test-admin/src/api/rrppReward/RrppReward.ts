import { RrppRewardConfig } from "../rrppRewardConfig/RrppRewardConfig";
import { Event } from "../event/Event";
import { Rrpp } from "../rrpp/Rrpp";

export type RrppReward = {
  configField?: RrppRewardConfig;
  createdAt: Date;
  earnedAt: Date;
  event?: Event;
  id: string;
  quantity: number;
  redeemedQuantity: number;
  rrpp?: Rrpp;
  status?: "earned" | "redeemed" | "expired";
  validatedAt: Date | null;
};
