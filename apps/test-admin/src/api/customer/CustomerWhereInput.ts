import { AddressListRelationFilter } from "../address/AddressListRelationFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { PurchaseListRelationFilter } from "../purchase/PurchaseListRelationFilter";

export type CustomerWhereInput = {
  addresses?: AddressListRelationFilter;
  createdAt?: DateTimeFilter;
  dateOfBirth?: DateTimeNullableFilter;
  dniNif?: StringNullableFilter;
  email?: StringFilter;
  firstName?: StringFilter;
  id?: StringFilter;
  lastName?: StringFilter;
  phone?: StringNullableFilter;
  purchases?: PurchaseListRelationFilter;
  updatedAt?: DateTimeFilter;
};
