import { TicketAvailability } from "../ticketAvailability/TicketAvailability";
import { Decimal } from "decimal.js";
import { Entry } from "../entry/Entry";
import { Event } from "../event/Event";
import { Invitation } from "../invitation/Invitation";
import { InvitationConfig } from "../invitationConfig/InvitationConfig";
import { PriceTier } from "../priceTier/PriceTier";
import { RrppCommission } from "../rrppCommission/RrppCommission";
import { RrppSupervisorCommission } from "../rrppSupervisorCommission/RrppSupervisorCommission";

export type TicketType = {
  availability?: TicketAvailability | null;
  basePrice: Decimal;
  createdAt: Date;
  description: string | null;
  entries?: Array<Entry>;
  event?: Event;
  id: string;
  invitation?: Array<Invitation>;
  invitationConfigs?: Array<InvitationConfig>;
  isNominative: boolean;
  maxPurchaseDate: Date | null;
  name: string;
  priceTiers?: Array<PriceTier>;
  rrppCommissions?: Array<RrppCommission>;
  rrppSupervisorCommissions?: Array<RrppSupervisorCommission>;
  status?: "active" | "inactive" | "sold_out";
  updatedAt: Date;
};
