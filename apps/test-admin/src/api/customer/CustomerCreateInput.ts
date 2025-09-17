import { AddressCreateNestedManyWithoutCustomersInput } from "./AddressCreateNestedManyWithoutCustomersInput";
import { PurchaseCreateNestedManyWithoutCustomersInput } from "./PurchaseCreateNestedManyWithoutCustomersInput";

export type CustomerCreateInput = {
  addresses?: AddressCreateNestedManyWithoutCustomersInput;
  dateOfBirth?: Date | null;
  dniNif?: string | null;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  purchases?: PurchaseCreateNestedManyWithoutCustomersInput;
};
