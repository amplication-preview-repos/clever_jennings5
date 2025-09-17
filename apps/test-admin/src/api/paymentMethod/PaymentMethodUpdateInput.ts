import { InputJsonValue } from "../../types";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";

export type PaymentMethodUpdateInput = {
  gatewayConfig?: InputJsonValue;
  gatewayType?: "stripe" | "square" | "redsys";
  isActive?: boolean;
  isDefault?: boolean;
  promoter?: PromoterWhereUniqueInput;
};
