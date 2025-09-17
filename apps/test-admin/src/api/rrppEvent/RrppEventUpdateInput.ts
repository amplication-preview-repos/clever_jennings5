import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppEventUpdateInput = {
  canGenerateReferralsOverride?: boolean | null;
  canSellPhysicalOverride?: boolean | null;
  event?: EventWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
  status?: "active" | "inactive";
};
