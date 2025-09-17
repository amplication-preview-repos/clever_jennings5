import { Module } from "@nestjs/common";
import { RrppRewardModuleBase } from "./base/rrppReward.module.base";
import { RrppRewardService } from "./rrppReward.service";
import { RrppRewardController } from "./rrppReward.controller";
import { RrppRewardResolver } from "./rrppReward.resolver";

@Module({
  imports: [RrppRewardModuleBase],
  controllers: [RrppRewardController],
  providers: [RrppRewardService, RrppRewardResolver],
  exports: [RrppRewardService],
})
export class RrppRewardModule {}
