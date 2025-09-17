import { SortOrder } from "../../util/SortOrder";

export type RrppSupervisorLiquidationOrderByInput = {
  createdAt?: SortOrder;
  id?: SortOrder;
  netAmountToPay?: SortOrder;
  periodEnd?: SortOrder;
  periodStart?: SortOrder;
  processedAt?: SortOrder;
  reference?: SortOrder;
  status?: SortOrder;
  supervisorId?: SortOrder;
  totalSubordinateSales?: SortOrder;
  totalSupervisorCommission?: SortOrder;
};
