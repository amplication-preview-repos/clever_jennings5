import { Module } from "@nestjs/common";
import { RrppRewardEarnedModuleBase } from "./base/rrppRewardEarned.module.base";
import { RrppRewardEarnedService } from "./rrppRewardEarned.service";
import { RrppRewardEarnedController } from "./rrppRewardEarned.controller";
import { RrppRewardEarnedResolver } from "./rrppRewardEarned.resolver";

@Module({
  imports: [RrppRewardEarnedModuleBase],
  controllers: [RrppRewardEarnedController],
  providers: [RrppRewardEarnedService, RrppRewardEarnedResolver],
  exports: [RrppRewardEarnedService],
})
export class RrppRewardEarnedModule {}
