import { SortOrder } from "../../util/SortOrder";

export type RrppOrderByInput = {
  code?: SortOrder;
  createdAt?: SortOrder;
  email?: SortOrder;
  firstName?: SortOrder;
  id?: SortOrder;
  isSupervisor?: SortOrder;
  lastName?: SortOrder;
  phone?: SortOrder;
  qrCode?: SortOrder;
  supervisorId?: SortOrder;
  updatedAt?: SortOrder;
  userId?: SortOrder;
};
