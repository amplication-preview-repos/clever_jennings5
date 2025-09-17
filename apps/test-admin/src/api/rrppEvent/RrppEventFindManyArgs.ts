import { RrppEventWhereInput } from "./RrppEventWhereInput";
import { RrppEventOrderByInput } from "./RrppEventOrderByInput";

export type RrppEventFindManyArgs = {
  where?: RrppEventWhereInput;
  orderBy?: Array<RrppEventOrderByInput>;
  skip?: number;
  take?: number;
};
