import * as graphql from "@nestjs/graphql";
import { PromoterConfigResolverBase } from "./base/promoterConfig.resolver.base";
import { PromoterConfig } from "./base/PromoterConfig";
import { PromoterConfigService } from "./promoterConfig.service";

@graphql.Resolver(() => PromoterConfig)
export class PromoterConfigResolver extends PromoterConfigResolverBase {
  constructor(protected readonly service: PromoterConfigService) {
    super(service);
  }
}
