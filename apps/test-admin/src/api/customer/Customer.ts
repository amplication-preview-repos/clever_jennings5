import { Address } from "../address/Address";
import { Purchase } from "../purchase/Purchase";

export type Customer = {
  addresses?: Array<Address>;
  createdAt: Date;
  dateOfBirth: Date | null;
  dniNif: string | null;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  phone: string | null;
  purchases?: Array<Purchase>;
  updatedAt: Date;
};
