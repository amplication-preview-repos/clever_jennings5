import { Promoter } from "../promoter/Promoter";
import { Rrpp } from "../rrpp/Rrpp";

export type RrppPromoter = {
  assignedAt: Date;
  createdAt: Date;
  id: string;
  isActive: boolean;
  promoter?: Promoter;
  rrpp?: Rrpp;
};
