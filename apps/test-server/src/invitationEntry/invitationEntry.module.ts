import { Module } from "@nestjs/common";
import { InvitationEntryModuleBase } from "./base/invitationEntry.module.base";
import { InvitationEntryService } from "./invitationEntry.service";
import { InvitationEntryController } from "./invitationEntry.controller";
import { InvitationEntryResolver } from "./invitationEntry.resolver";

@Module({
  imports: [InvitationEntryModuleBase],
  controllers: [InvitationEntryController],
  providers: [InvitationEntryService, InvitationEntryResolver],
  exports: [InvitationEntryService],
})
export class InvitationEntryModule {}
