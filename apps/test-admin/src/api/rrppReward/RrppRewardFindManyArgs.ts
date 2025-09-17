import { RrppRewardWhereInput } from "./RrppRewardWhereInput";
import { RrppRewardOrderByInput } from "./RrppRewardOrderByInput";

export type RrppRewardFindManyArgs = {
  where?: RrppRewardWhereInput;
  orderBy?: Array<RrppRewardOrderByInput>;
  skip?: number;
  take?: number;
};
