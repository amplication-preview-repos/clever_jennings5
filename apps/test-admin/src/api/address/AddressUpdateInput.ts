import { CustomerWhereUniqueInput } from "../customer/CustomerWhereUniqueInput";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";

export type AddressUpdateInput = {
  addressType?: "billing" | "venue" | "shipping" | "other";
  apartmentUnit?: string | null;
  city?: string;
  country?: string;
  customer?: CustomerWhereUniqueInput | null;
  event?: EventWhereUniqueInput | null;
  formattedAddress?: string | null;
  isPrimary?: boolean;
  isValidated?: boolean;
  label?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  postalCode?: string;
  promoter?: PromoterWhereUniqueInput | null;
  stateProvince?: string;
  streetAddress?: string;
  streetNumber?: string | null;
};
