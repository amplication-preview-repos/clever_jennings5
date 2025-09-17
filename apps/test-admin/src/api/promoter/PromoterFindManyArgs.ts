import { PromoterWhereInput } from "./PromoterWhereInput";
import { PromoterOrderByInput } from "./PromoterOrderByInput";

export type PromoterFindManyArgs = {
  where?: PromoterWhereInput;
  orderBy?: Array<PromoterOrderByInput>;
  skip?: number;
  take?: number;
};
