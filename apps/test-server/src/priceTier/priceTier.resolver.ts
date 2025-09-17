import * as graphql from "@nestjs/graphql";
import { PriceTierResolverBase } from "./base/priceTier.resolver.base";
import { PriceTier } from "./base/PriceTier";
import { PriceTierService } from "./priceTier.service";

@graphql.Resolver(() => PriceTier)
export class PriceTierResolver extends PriceTierResolverBase {
  constructor(protected readonly service: PriceTierService) {
    super(service);
  }
}
