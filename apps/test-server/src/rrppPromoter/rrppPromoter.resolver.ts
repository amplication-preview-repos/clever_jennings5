import * as graphql from "@nestjs/graphql";
import { RrppPromoterResolverBase } from "./base/rrppPromoter.resolver.base";
import { RrppPromoter } from "./base/RrppPromoter";
import { RrppPromoterService } from "./rrppPromoter.service";

@graphql.Resolver(() => RrppPromoter)
export class RrppPromoterResolver extends RrppPromoterResolverBase {
  constructor(protected readonly service: RrppPromoterService) {
    super(service);
  }
}
