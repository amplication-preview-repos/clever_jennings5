import * as graphql from "@nestjs/graphql";
import { RrppRewardEarnedResolverBase } from "./base/rrppRewardEarned.resolver.base";
import { RrppRewardEarned } from "./base/RrppRewardEarned";
import { RrppRewardEarnedService } from "./rrppRewardEarned.service";

@graphql.Resolver(() => RrppRewardEarned)
export class RrppRewardEarnedResolver extends RrppRewardEarnedResolverBase {
  constructor(protected readonly service: RrppRewardEarnedService) {
    super(service);
  }
}
