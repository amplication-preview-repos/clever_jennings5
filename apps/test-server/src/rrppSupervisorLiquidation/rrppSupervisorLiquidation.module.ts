import { Module } from "@nestjs/common";
import { RrppSupervisorLiquidationModuleBase } from "./base/rrppSupervisorLiquidation.module.base";
import { RrppSupervisorLiquidationService } from "./rrppSupervisorLiquidation.service";
import { RrppSupervisorLiquidationController } from "./rrppSupervisorLiquidation.controller";
import { RrppSupervisorLiquidationResolver } from "./rrppSupervisorLiquidation.resolver";

@Module({
  imports: [RrppSupervisorLiquidationModuleBase],
  controllers: [RrppSupervisorLiquidationController],
  providers: [
    RrppSupervisorLiquidationService,
    RrppSupervisorLiquidationResolver,
  ],
  exports: [RrppSupervisorLiquidationService],
})
export class RrppSupervisorLiquidationModule {}
