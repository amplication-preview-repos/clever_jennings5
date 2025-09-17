import * as graphql from "@nestjs/graphql";
import { PromoterResolverBase } from "./base/promoter.resolver.base";
import { Promoter } from "./base/Promoter";
import { PromoterService } from "./promoter.service";

@graphql.Resolver(() => Promoter)
export class PromoterResolver extends PromoterResolverBase {
  constructor(protected readonly service: PromoterService) {
    super(service);
  }
}
