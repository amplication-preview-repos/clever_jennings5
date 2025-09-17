import * as graphql from "@nestjs/graphql";
import { RrppLiquidationResolverBase } from "./base/rrppLiquidation.resolver.base";
import { RrppLiquidation } from "./base/RrppLiquidation";
import { RrppLiquidationService } from "./rrppLiquidation.service";

@graphql.Resolver(() => RrppLiquidation)
export class RrppLiquidationResolver extends RrppLiquidationResolverBase {
  constructor(protected readonly service: RrppLiquidationService) {
    super(service);
  }
}
