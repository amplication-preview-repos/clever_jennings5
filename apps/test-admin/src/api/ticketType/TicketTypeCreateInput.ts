import { TicketAvailabilityWhereUniqueInput } from "../ticketAvailability/TicketAvailabilityWhereUniqueInput";
import { Decimal } from "decimal.js";
import { EntryCreateNestedManyWithoutTicketTypesInput } from "./EntryCreateNestedManyWithoutTicketTypesInput";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { InvitationCreateNestedManyWithoutTicketTypesInput } from "./InvitationCreateNestedManyWithoutTicketTypesInput";
import { InvitationConfigCreateNestedManyWithoutTicketTypesInput } from "./InvitationConfigCreateNestedManyWithoutTicketTypesInput";
import { PriceTierCreateNestedManyWithoutTicketTypesInput } from "./PriceTierCreateNestedManyWithoutTicketTypesInput";
import { RrppCommissionCreateNestedManyWithoutTicketTypesInput } from "./RrppCommissionCreateNestedManyWithoutTicketTypesInput";
import { RrppSupervisorCommissionCreateNestedManyWithoutTicketTypesInput } from "./RrppSupervisorCommissionCreateNestedManyWithoutTicketTypesInput";

export type TicketTypeCreateInput = {
  availability?: TicketAvailabilityWhereUniqueInput | null;
  basePrice: Decimal;
  description?: string | null;
  entries?: EntryCreateNestedManyWithoutTicketTypesInput;
  event: EventWhereUniqueInput;
  invitation?: InvitationCreateNestedManyWithoutTicketTypesInput;
  invitationConfigs?: InvitationConfigCreateNestedManyWithoutTicketTypesInput;
  isNominative: boolean;
  maxPurchaseDate?: Date | null;
  name: string;
  priceTiers?: PriceTierCreateNestedManyWithoutTicketTypesInput;
  rrppCommissions?: RrppCommissionCreateNestedManyWithoutTicketTypesInput;
  rrppSupervisorCommissions?: RrppSupervisorCommissionCreateNestedManyWithoutTicketTypesInput;
  status: "active" | "inactive" | "sold_out";
};
