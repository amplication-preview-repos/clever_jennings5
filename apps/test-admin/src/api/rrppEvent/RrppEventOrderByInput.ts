import { SortOrder } from "../../util/SortOrder";

export type RrppEventOrderByInput = {
  canGenerateReferralsOverride?: SortOrder;
  canSellPhysicalOverride?: SortOrder;
  createdAt?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  rrppId?: SortOrder;
  status?: SortOrder;
};
