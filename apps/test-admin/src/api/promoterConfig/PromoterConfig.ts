import { JsonValue } from "type-fest";
import { Promoter } from "../promoter/Promoter";

export type PromoterConfig = {
  createdAt: Date;
  defaultCurrency: string;
  defaultPaymentGateway?: "stripe" | "square" | "redsys";
  generalTermsConditions: string | null;
  id: string;
  notificationSettings: JsonValue;
  privacyPolicy: string | null;
  promoter?: Promoter;
  themeSettings: JsonValue;
  updatedAt: Date;
};
