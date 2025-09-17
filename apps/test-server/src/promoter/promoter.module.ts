import { Module } from "@nestjs/common";
import { PromoterModuleBase } from "./base/promoter.module.base";
import { PromoterService } from "./promoter.service";
import { PromoterController } from "./promoter.controller";
import { PromoterResolver } from "./promoter.resolver";

@Module({
  imports: [PromoterModuleBase],
  controllers: [PromoterController],
  providers: [PromoterService, PromoterResolver],
  exports: [PromoterService],
})
export class PromoterModule {}
