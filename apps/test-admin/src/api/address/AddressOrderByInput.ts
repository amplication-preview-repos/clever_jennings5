import { SortOrder } from "../../util/SortOrder";

export type AddressOrderByInput = {
  addressType?: SortOrder;
  apartmentUnit?: SortOrder;
  city?: SortOrder;
  country?: SortOrder;
  createdAt?: SortOrder;
  customerId?: SortOrder;
  eventId?: SortOrder;
  formattedAddress?: SortOrder;
  id?: SortOrder;
  isPrimary?: SortOrder;
  isValidated?: SortOrder;
  label?: SortOrder;
  latitude?: SortOrder;
  longitude?: SortOrder;
  postalCode?: SortOrder;
  promoterId?: SortOrder;
  stateProvince?: SortOrder;
  streetAddress?: SortOrder;
  streetNumber?: SortOrder;
  updatedAt?: SortOrder;
};
