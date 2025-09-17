import * as graphql from "@nestjs/graphql";
import { InvitationEntryResolverBase } from "./base/invitationEntry.resolver.base";
import { InvitationEntry } from "./base/InvitationEntry";
import { InvitationEntryService } from "./invitationEntry.service";

@graphql.Resolver(() => InvitationEntry)
export class InvitationEntryResolver extends InvitationEntryResolverBase {
  constructor(protected readonly service: InvitationEntryService) {
    super(service);
  }
}
