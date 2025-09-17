import { SortOrder } from "../../util/SortOrder";

export type RrppRewardOrderByInput = {
  configId?: SortOrder;
  createdAt?: SortOrder;
  earnedAt?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  quantity?: SortOrder;
  redeemedQuantity?: SortOrder;
  rrppId?: SortOrder;
  status?: SortOrder;
  validatedAt?: SortOrder;
};
