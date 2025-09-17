import { SortOrder } from "../../util/SortOrder";

export type PromoterConfigOrderByInput = {
  createdAt?: SortOrder;
  defaultCurrency?: SortOrder;
  defaultPaymentGateway?: SortOrder;
  generalTermsConditions?: SortOrder;
  id?: SortOrder;
  notificationSettings?: SortOrder;
  privacyPolicy?: SortOrder;
  promoterId?: SortOrder;
  themeSettings?: SortOrder;
  updatedAt?: SortOrder;
};
