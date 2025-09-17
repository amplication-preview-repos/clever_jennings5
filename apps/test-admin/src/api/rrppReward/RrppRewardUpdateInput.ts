import { RrppRewardConfigWhereUniqueInput } from "../rrppRewardConfig/RrppRewardConfigWhereUniqueInput";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppRewardUpdateInput = {
  configField?: RrppRewardConfigWhereUniqueInput;
  event?: EventWhereUniqueInput;
  quantity?: number;
  redeemedQuantity?: number;
  rrpp?: RrppWhereUniqueInput;
  status?: "earned" | "redeemed" | "expired";
  validatedAt?: Date | null;
};
