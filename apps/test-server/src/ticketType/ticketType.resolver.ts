import * as graphql from "@nestjs/graphql";
import { TicketTypeResolverBase } from "./base/ticketType.resolver.base";
import { TicketType } from "./base/TicketType";
import { TicketTypeService } from "./ticketType.service";

@graphql.Resolver(() => TicketType)
export class TicketTypeResolver extends TicketTypeResolverBase {
  constructor(protected readonly service: TicketTypeService) {
    super(service);
  }
}
