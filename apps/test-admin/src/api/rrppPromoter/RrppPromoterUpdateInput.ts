import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppPromoterUpdateInput = {
  isActive?: boolean;
  promoter?: PromoterWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
};
