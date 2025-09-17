import { PromoterConfigWhereInput } from "./PromoterConfigWhereInput";
import { PromoterConfigOrderByInput } from "./PromoterConfigOrderByInput";

export type PromoterConfigFindManyArgs = {
  where?: PromoterConfigWhereInput;
  orderBy?: Array<PromoterConfigOrderByInput>;
  skip?: number;
  take?: number;
};
