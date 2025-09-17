import { PriceTierWhereInput } from "./PriceTierWhereInput";
import { PriceTierOrderByInput } from "./PriceTierOrderByInput";

export type PriceTierFindManyArgs = {
  where?: PriceTierWhereInput;
  orderBy?: Array<PriceTierOrderByInput>;
  skip?: number;
  take?: number;
};
