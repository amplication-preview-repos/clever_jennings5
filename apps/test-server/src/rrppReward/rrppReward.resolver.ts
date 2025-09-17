import * as graphql from "@nestjs/graphql";
import { RrppRewardResolverBase } from "./base/rrppReward.resolver.base";
import { RrppReward } from "./base/RrppReward";
import { RrppRewardService } from "./rrppReward.service";

@graphql.Resolver(() => RrppReward)
export class RrppRewardResolver extends RrppRewardResolverBase {
  constructor(protected readonly service: RrppRewardService) {
    super(service);
  }
}
