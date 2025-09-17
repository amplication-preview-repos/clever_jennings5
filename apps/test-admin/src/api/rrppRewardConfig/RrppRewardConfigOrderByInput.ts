import { SortOrder } from "../../util/SortOrder";

export type RrppRewardConfigOrderByInput = {
  createdAt?: SortOrder;
  description?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  maxQuantity?: SortOrder;
  minSalesRequired?: SortOrder;
  requiresApproval?: SortOrder;
  rewardType?: SortOrder;
  rewardValue?: SortOrder;
  status?: SortOrder;
  validFrom?: SortOrder;
  validUntil?: SortOrder;
};
