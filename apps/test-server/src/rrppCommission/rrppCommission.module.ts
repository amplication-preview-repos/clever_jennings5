import { Module } from "@nestjs/common";
import { RrppCommissionModuleBase } from "./base/rrppCommission.module.base";
import { RrppCommissionService } from "./rrppCommission.service";
import { RrppCommissionController } from "./rrppCommission.controller";
import { RrppCommissionResolver } from "./rrppCommission.resolver";

@Module({
  imports: [RrppCommissionModuleBase],
  controllers: [RrppCommissionController],
  providers: [RrppCommissionService, RrppCommissionResolver],
  exports: [RrppCommissionService],
})
export class RrppCommissionModule {}
