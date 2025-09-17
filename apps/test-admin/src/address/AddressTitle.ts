import { Address as TAddress } from "../api/address/Address";

export const ADDRESS_TITLE_FIELD = "apartmentUnit";

export const AddressTitle = (record: TAddress): string => {
  return record.apartmentUnit?.toString() || String(record.id);
};
