import { InputJsonValue } from "../../types";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";

export type PromoterConfigCreateInput = {
  defaultCurrency: string;
  defaultPaymentGateway: "stripe" | "square" | "redsys";
  generalTermsConditions?: string | null;
  notificationSettings?: InputJsonValue;
  privacyPolicy?: string | null;
  promoter: PromoterWhereUniqueInput;
  themeSettings?: InputJsonValue;
};
