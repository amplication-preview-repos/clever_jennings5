import { Module } from "@nestjs/common";
import { InvitationConfigModuleBase } from "./base/invitationConfig.module.base";
import { InvitationConfigService } from "./invitationConfig.service";
import { InvitationConfigController } from "./invitationConfig.controller";
import { InvitationConfigResolver } from "./invitationConfig.resolver";

@Module({
  imports: [InvitationConfigModuleBase],
  controllers: [InvitationConfigController],
  providers: [InvitationConfigService, InvitationConfigResolver],
  exports: [InvitationConfigService],
})
export class InvitationConfigModule {}
