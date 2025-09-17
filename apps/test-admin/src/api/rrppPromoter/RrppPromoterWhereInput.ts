import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanFilter } from "../../util/BooleanFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";

export type RrppPromoterWhereInput = {
  assignedAt?: DateTimeFilter;
  createdAt?: DateTimeFilter;
  id?: StringFilter;
  isActive?: BooleanFilter;
  promoter?: PromoterWhereUniqueInput;
  rrpp?: RrppWhereUniqueInput;
};
