import * as graphql from "@nestjs/graphql";
import { EventCancellationResolverBase } from "./base/eventCancellation.resolver.base";
import { EventCancellation } from "./base/EventCancellation";
import { EventCancellationService } from "./eventCancellation.service";

@graphql.Resolver(() => EventCancellation)
export class EventCancellationResolver extends EventCancellationResolverBase {
  constructor(protected readonly service: EventCancellationService) {
    super(service);
  }
}
