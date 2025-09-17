import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppCreateNestedManyWithoutUserAccountsInput } from "./RrppCreateNestedManyWithoutUserAccountsInput";

export type UserAccountCreateInput = {
  email: string;
  firstName: string;
  keycloakId: string;
  lastName: string;
  promoter?: PromoterWhereUniqueInput | null;
  rrpp?: RrppCreateNestedManyWithoutUserAccountsInput;
  status: "active" | "inactive" | "suspended";
};
