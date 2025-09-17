import { SortOrder } from "../../util/SortOrder";

export type RrppRewardEarnedOrderByInput = {
  createdAt?: SortOrder;
  earnedAt?: SortOrder;
  earnedQuantity?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  redeemedQuantity?: SortOrder;
  rewardConfigId?: SortOrder;
  rrppId?: SortOrder;
  status?: SortOrder;
  validatedAt?: SortOrder;
};
