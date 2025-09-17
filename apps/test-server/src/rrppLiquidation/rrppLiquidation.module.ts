import { Module } from "@nestjs/common";
import { RrppLiquidationModuleBase } from "./base/rrppLiquidation.module.base";
import { RrppLiquidationService } from "./rrppLiquidation.service";
import { RrppLiquidationController } from "./rrppLiquidation.controller";
import { RrppLiquidationResolver } from "./rrppLiquidation.resolver";

@Module({
  imports: [RrppLiquidationModuleBase],
  controllers: [RrppLiquidationController],
  providers: [RrppLiquidationService, RrppLiquidationResolver],
  exports: [RrppLiquidationService],
})
export class RrppLiquidationModule {}
