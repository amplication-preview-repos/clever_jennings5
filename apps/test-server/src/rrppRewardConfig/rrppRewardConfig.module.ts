import { Module } from "@nestjs/common";
import { RrppRewardConfigModuleBase } from "./base/rrppRewardConfig.module.base";
import { RrppRewardConfigService } from "./rrppRewardConfig.service";
import { RrppRewardConfigController } from "./rrppRewardConfig.controller";
import { RrppRewardConfigResolver } from "./rrppRewardConfig.resolver";

@Module({
  imports: [RrppRewardConfigModuleBase],
  controllers: [RrppRewardConfigController],
  providers: [RrppRewardConfigService, RrppRewardConfigResolver],
  exports: [RrppRewardConfigService],
})
export class RrppRewardConfigModule {}
