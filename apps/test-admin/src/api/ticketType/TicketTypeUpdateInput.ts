import { TicketAvailabilityWhereUniqueInput } from "../ticketAvailability/TicketAvailabilityWhereUniqueInput";
import { Decimal } from "decimal.js";
import { EntryUpdateManyWithoutTicketTypesInput } from "./EntryUpdateManyWithoutTicketTypesInput";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { InvitationUpdateManyWithoutTicketTypesInput } from "./InvitationUpdateManyWithoutTicketTypesInput";
import { InvitationConfigUpdateManyWithoutTicketTypesInput } from "./InvitationConfigUpdateManyWithoutTicketTypesInput";
import { PriceTierUpdateManyWithoutTicketTypesInput } from "./PriceTierUpdateManyWithoutTicketTypesInput";
import { RrppCommissionUpdateManyWithoutTicketTypesInput } from "./RrppCommissionUpdateManyWithoutTicketTypesInput";
import { RrppSupervisorCommissionUpdateManyWithoutTicketTypesInput } from "./RrppSupervisorCommissionUpdateManyWithoutTicketTypesInput";

export type TicketTypeUpdateInput = {
  availability?: TicketAvailabilityWhereUniqueInput | null;
  basePrice?: Decimal;
  description?: string | null;
  entries?: EntryUpdateManyWithoutTicketTypesInput;
  event?: EventWhereUniqueInput;
  invitation?: InvitationUpdateManyWithoutTicketTypesInput;
  invitationConfigs?: InvitationConfigUpdateManyWithoutTicketTypesInput;
  isNominative?: boolean;
  maxPurchaseDate?: Date | null;
  name?: string;
  priceTiers?: PriceTierUpdateManyWithoutTicketTypesInput;
  rrppCommissions?: RrppCommissionUpdateManyWithoutTicketTypesInput;
  rrppSupervisorCommissions?: RrppSupervisorCommissionUpdateManyWithoutTicketTypesInput;
  status?: "active" | "inactive" | "sold_out";
};
