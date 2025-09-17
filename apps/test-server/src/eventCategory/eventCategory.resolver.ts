import * as graphql from "@nestjs/graphql";
import { EventCategoryResolverBase } from "./base/eventCategory.resolver.base";
import { EventCategory } from "./base/EventCategory";
import { EventCategoryService } from "./eventCategory.service";

@graphql.Resolver(() => EventCategory)
export class EventCategoryResolver extends EventCategoryResolverBase {
  constructor(protected readonly service: EventCategoryService) {
    super(service);
  }
}
