import { Module } from "@nestjs/common";
import { RrppSupervisorCommissionModuleBase } from "./base/rrppSupervisorCommission.module.base";
import { RrppSupervisorCommissionService } from "./rrppSupervisorCommission.service";
import { RrppSupervisorCommissionController } from "./rrppSupervisorCommission.controller";
import { RrppSupervisorCommissionResolver } from "./rrppSupervisorCommission.resolver";

@Module({
  imports: [RrppSupervisorCommissionModuleBase],
  controllers: [RrppSupervisorCommissionController],
  providers: [
    RrppSupervisorCommissionService,
    RrppSupervisorCommissionResolver,
  ],
  exports: [RrppSupervisorCommissionService],
})
export class RrppSupervisorCommissionModule {}
