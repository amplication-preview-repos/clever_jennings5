import * as graphql from "@nestjs/graphql";
import { InvitationConfigResolverBase } from "./base/invitationConfig.resolver.base";
import { InvitationConfig } from "./base/InvitationConfig";
import { InvitationConfigService } from "./invitationConfig.service";

@graphql.Resolver(() => InvitationConfig)
export class InvitationConfigResolver extends InvitationConfigResolverBase {
  constructor(protected readonly service: InvitationConfigService) {
    super(service);
  }
}
