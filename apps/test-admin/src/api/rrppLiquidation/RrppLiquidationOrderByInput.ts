import { SortOrder } from "../../util/SortOrder";

export type RrppLiquidationOrderByInput = {
  createdAt?: SortOrder;
  id?: SortOrder;
  liquidationType?: SortOrder;
  netAmountToPay?: SortOrder;
  periodEnd?: SortOrder;
  periodStart?: SortOrder;
  processedAt?: SortOrder;
  reference?: SortOrder;
  rrppId?: SortOrder;
  supervisorId?: SortOrder;
  totalCommissionAmount?: SortOrder;
  totalSalesAmount?: SortOrder;
};
