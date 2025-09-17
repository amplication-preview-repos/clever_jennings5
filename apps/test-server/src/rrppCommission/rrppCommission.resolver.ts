import * as graphql from "@nestjs/graphql";
import { RrppCommissionResolverBase } from "./base/rrppCommission.resolver.base";
import { RrppCommission } from "./base/RrppCommission";
import { RrppCommissionService } from "./rrppCommission.service";

@graphql.Resolver(() => RrppCommission)
export class RrppCommissionResolver extends RrppCommissionResolverBase {
  constructor(protected readonly service: RrppCommissionService) {
    super(service);
  }
}
