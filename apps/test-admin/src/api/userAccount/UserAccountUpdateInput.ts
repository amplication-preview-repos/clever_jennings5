import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppUpdateManyWithoutUserAccountsInput } from "./RrppUpdateManyWithoutUserAccountsInput";

export type UserAccountUpdateInput = {
  email?: string;
  firstName?: string;
  keycloakId?: string;
  lastName?: string;
  promoter?: PromoterWhereUniqueInput | null;
  rrpp?: RrppUpdateManyWithoutUserAccountsInput;
  status?: "active" | "inactive" | "suspended";
};
