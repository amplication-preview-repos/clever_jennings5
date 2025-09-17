import { RrppWhereInput } from "./RrppWhereInput";
import { RrppOrderByInput } from "./RrppOrderByInput";

export type RrppFindManyArgs = {
  where?: RrppWhereInput;
  orderBy?: Array<RrppOrderByInput>;
  skip?: number;
  take?: number;
};
