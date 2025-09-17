import { SortOrder } from "../../util/SortOrder";

export type UserAccountOrderByInput = {
  createdAt?: SortOrder;
  email?: SortOrder;
  firstName?: SortOrder;
  id?: SortOrder;
  keycloakId?: SortOrder;
  lastName?: SortOrder;
  promoterId?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
};
