import * as graphql from "@nestjs/graphql";
import { TicketAvailabilityResolverBase } from "./base/ticketAvailability.resolver.base";
import { TicketAvailability } from "./base/TicketAvailability";
import { TicketAvailabilityService } from "./ticketAvailability.service";

@graphql.Resolver(() => TicketAvailability)
export class TicketAvailabilityResolver extends TicketAvailabilityResolverBase {
  constructor(protected readonly service: TicketAvailabilityService) {
    super(service);
  }
}
