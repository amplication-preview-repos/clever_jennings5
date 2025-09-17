import * as graphql from "@nestjs/graphql";
import { RrppEventResolverBase } from "./base/rrppEvent.resolver.base";
import { RrppEvent } from "./base/RrppEvent";
import { RrppEventService } from "./rrppEvent.service";

@graphql.Resolver(() => RrppEvent)
export class RrppEventResolver extends RrppEventResolverBase {
  constructor(protected readonly service: RrppEventService) {
    super(service);
  }
}
