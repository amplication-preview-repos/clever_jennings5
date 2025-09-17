import { Promoter } from "../promoter/Promoter";
import { Rrpp } from "../rrpp/Rrpp";

export type UserAccount = {
  createdAt: Date;
  email: string;
  firstName: string;
  id: string;
  keycloakId: string;
  lastName: string;
  promoter?: Promoter | null;
  rrpp?: Array<Rrpp>;
  status?: "active" | "inactive" | "suspended";
  updatedAt: Date;
};
