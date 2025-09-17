import { Event } from "../event/Event";
import { Rrpp } from "../rrpp/Rrpp";

export type RrppEvent = {
  canGenerateReferralsOverride: boolean | null;
  canSellPhysicalOverride: boolean | null;
  createdAt: Date;
  event?: Event;
  id: string;
  rrpp?: Rrpp;
  status?: "active" | "inactive";
};
