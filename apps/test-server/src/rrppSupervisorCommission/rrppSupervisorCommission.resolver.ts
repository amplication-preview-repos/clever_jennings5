import * as graphql from "@nestjs/graphql";
import { RrppSupervisorCommissionResolverBase } from "./base/rrppSupervisorCommission.resolver.base";
import { RrppSupervisorCommission } from "./base/RrppSupervisorCommission";
import { RrppSupervisorCommissionService } from "./rrppSupervisorCommission.service";

@graphql.Resolver(() => RrppSupervisorCommission)
export class RrppSupervisorCommissionResolver extends RrppSupervisorCommissionResolverBase {
  constructor(protected readonly service: RrppSupervisorCommissionService) {
    super(service);
  }
}
