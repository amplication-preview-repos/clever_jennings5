import { Customer } from "../customer/Customer";
import { Event } from "../event/Event";
import { Promoter } from "../promoter/Promoter";

export type Address = {
  addressType?: "billing" | "venue" | "shipping" | "other";
  apartmentUnit: string | null;
  city: string;
  country: string;
  createdAt: Date;
  customer?: Customer | null;
  event?: Event | null;
  formattedAddress: string | null;
  id: string;
  isPrimary: boolean;
  isValidated: boolean;
  label: string | null;
  latitude: number | null;
  longitude: number | null;
  postalCode: string;
  promoter?: Promoter | null;
  stateProvince: string;
  streetAddress: string;
  streetNumber: string | null;
  updatedAt: Date;
};
