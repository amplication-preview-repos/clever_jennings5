import { InputJsonValue } from "../../types";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";

export type PaymentMethodCreateInput = {
  gatewayConfig?: InputJsonValue;
  gatewayType: "stripe" | "square" | "redsys";
  isActive: boolean;
  isDefault: boolean;
  promoter: PromoterWhereUniqueInput;
};
