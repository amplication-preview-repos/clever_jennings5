import { DateTimeFilter } from "../../util/DateTimeFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanFilter } from "../../util/BooleanFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";

export type PaymentMethodWhereInput = {
  createdAt?: DateTimeFilter;
  gatewayConfig?: JsonFilter;
  gatewayType?: "stripe" | "square" | "redsys";
  id?: StringFilter;
  isActive?: BooleanFilter;
  isDefault?: BooleanFilter;
  promoter?: PromoterWhereUniqueInput;
};
