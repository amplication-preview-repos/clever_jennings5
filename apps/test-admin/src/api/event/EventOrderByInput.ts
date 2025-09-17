import { SortOrder } from "../../util/SortOrder";

export type EventOrderByInput = {
  categoryId?: SortOrder;
  createdAt?: SortOrder;
  description?: SortOrder;
  endDate?: SortOrder;
  eventType?: SortOrder;
  id?: SortOrder;
  mainImageUrl?: SortOrder;
  maxTicketsPerPurchase?: SortOrder;
  name?: SortOrder;
  promoterId?: SortOrder;
  publicationDate?: SortOrder;
  salesEndDate?: SortOrder;
  startDate?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
  visibility?: SortOrder;
};
