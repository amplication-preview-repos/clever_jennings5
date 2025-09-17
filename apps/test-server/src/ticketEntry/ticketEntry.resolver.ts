import * as graphql from "@nestjs/graphql";
import { TicketEntryResolverBase } from "./base/ticketEntry.resolver.base";
import { TicketEntry } from "./base/TicketEntry";
import { TicketEntryService } from "./ticketEntry.service";

@graphql.Resolver(() => TicketEntry)
export class TicketEntryResolver extends TicketEntryResolverBase {
  constructor(protected readonly service: TicketEntryService) {
    super(service);
  }
}
