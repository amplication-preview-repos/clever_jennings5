import * as graphql from "@nestjs/graphql";
import { RrppRewardConfigResolverBase } from "./base/rrppRewardConfig.resolver.base";
import { RrppRewardConfig } from "./base/RrppRewardConfig";
import { RrppRewardConfigService } from "./rrppRewardConfig.service";

@graphql.Resolver(() => RrppRewardConfig)
export class RrppRewardConfigResolver extends RrppRewardConfigResolverBase {
  constructor(protected readonly service: RrppRewardConfigService) {
    super(service);
  }
}
