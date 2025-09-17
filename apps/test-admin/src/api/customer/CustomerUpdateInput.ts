import { AddressUpdateManyWithoutCustomersInput } from "./AddressUpdateManyWithoutCustomersInput";
import { PurchaseUpdateManyWithoutCustomersInput } from "./PurchaseUpdateManyWithoutCustomersInput";

export type CustomerUpdateInput = {
  addresses?: AddressUpdateManyWithoutCustomersInput;
  dateOfBirth?: Date | null;
  dniNif?: string | null;
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  purchases?: PurchaseUpdateManyWithoutCustomersInput;
};
