import { Module } from "@nestjs/common";
import { PromoterConfigModuleBase } from "./base/promoterConfig.module.base";
import { PromoterConfigService } from "./promoterConfig.service";
import { PromoterConfigController } from "./promoterConfig.controller";
import { PromoterConfigResolver } from "./promoterConfig.resolver";

@Module({
  imports: [PromoterConfigModuleBase],
  controllers: [PromoterConfigController],
  providers: [PromoterConfigService, PromoterConfigResolver],
  exports: [PromoterConfigService],
})
export class PromoterConfigModule {}
