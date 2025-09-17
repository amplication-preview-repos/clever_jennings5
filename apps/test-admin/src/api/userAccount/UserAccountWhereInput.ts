import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppListRelationFilter } from "../rrpp/RrppListRelationFilter";

export type UserAccountWhereInput = {
  createdAt?: DateTimeFilter;
  email?: StringFilter;
  firstName?: StringFilter;
  id?: StringFilter;
  keycloakId?: StringFilter;
  lastName?: StringFilter;
  promoter?: PromoterWhereUniqueInput;
  rrpp?: RrppListRelationFilter;
  status?: "active" | "inactive" | "suspended";
  updatedAt?: DateTimeFilter;
};
