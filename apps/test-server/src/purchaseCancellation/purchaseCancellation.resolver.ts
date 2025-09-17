import * as graphql from "@nestjs/graphql";
import { PurchaseCancellationResolverBase } from "./base/purchaseCancellation.resolver.base";
import { PurchaseCancellation } from "./base/PurchaseCancellation";
import { PurchaseCancellationService } from "./purchaseCancellation.service";

@graphql.Resolver(() => PurchaseCancellation)
export class PurchaseCancellationResolver extends PurchaseCancellationResolverBase {
  constructor(protected readonly service: PurchaseCancellationService) {
    super(service);
  }
}
