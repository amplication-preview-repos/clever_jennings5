import { Module } from "@nestjs/common";
import { RrppPromoterModuleBase } from "./base/rrppPromoter.module.base";
import { RrppPromoterService } from "./rrppPromoter.service";
import { RrppPromoterController } from "./rrppPromoter.controller";
import { RrppPromoterResolver } from "./rrppPromoter.resolver";

@Module({
  imports: [RrppPromoterModuleBase],
  controllers: [RrppPromoterController],
  providers: [RrppPromoterService, RrppPromoterResolver],
  exports: [RrppPromoterService],
})
export class RrppPromoterModule {}
