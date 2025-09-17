import * as graphql from "@nestjs/graphql";
import { RrppSupervisorLiquidationResolverBase } from "./base/rrppSupervisorLiquidation.resolver.base";
import { RrppSupervisorLiquidation } from "./base/RrppSupervisorLiquidation";
import { RrppSupervisorLiquidationService } from "./rrppSupervisorLiquidation.service";

@graphql.Resolver(() => RrppSupervisorLiquidation)
export class RrppSupervisorLiquidationResolver extends RrppSupervisorLiquidationResolverBase {
  constructor(protected readonly service: RrppSupervisorLiquidationService) {
    super(service);
  }
}
