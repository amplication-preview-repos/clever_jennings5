import { PurchaseCancellationWhereInput } from "./PurchaseCancellationWhereInput";
import { PurchaseCancellationOrderByInput } from "./PurchaseCancellationOrderByInput";

export type PurchaseCancellationFindManyArgs = {
  where?: PurchaseCancellationWhereInput;
  orderBy?: Array<PurchaseCancellationOrderByInput>;
  skip?: number;
  take?: number;
};
