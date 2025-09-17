import { SortOrder } from "../../util/SortOrder";

export type RrppSupervisorCommissionOrderByInput = {
  commissionType?: SortOrder;
  commissionValue?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  isActive?: SortOrder;
  promoterId?: SortOrder;
  subordinateId?: SortOrder;
  supervisorId?: SortOrder;
  ticketTypeId?: SortOrder;
};
