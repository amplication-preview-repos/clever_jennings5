import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppPromoterCreateInput = {
  isActive: boolean;
  promoter: PromoterWhereUniqueInput;
  rrpp: RrppWhereUniqueInput;
};
