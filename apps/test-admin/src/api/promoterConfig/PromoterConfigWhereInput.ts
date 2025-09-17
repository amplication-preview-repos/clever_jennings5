import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";

export type PromoterConfigWhereInput = {
  createdAt?: DateTimeFilter;
  defaultCurrency?: StringFilter;
  defaultPaymentGateway?: "stripe" | "square" | "redsys";
  generalTermsConditions?: StringNullableFilter;
  id?: StringFilter;
  notificationSettings?: JsonFilter;
  privacyPolicy?: StringNullableFilter;
  promoter?: PromoterWhereUniqueInput;
  themeSettings?: JsonFilter;
  updatedAt?: DateTimeFilter;
};
