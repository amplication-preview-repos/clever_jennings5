import { Module } from "@nestjs/common";
import { PurchaseCancellationModuleBase } from "./base/purchaseCancellation.module.base";
import { PurchaseCancellationService } from "./purchaseCancellation.service";
import { PurchaseCancellationController } from "./purchaseCancellation.controller";
import { PurchaseCancellationResolver } from "./purchaseCancellation.resolver";

@Module({
  imports: [PurchaseCancellationModuleBase],
  controllers: [PurchaseCancellationController],
  providers: [PurchaseCancellationService, PurchaseCancellationResolver],
  exports: [PurchaseCancellationService],
})
export class PurchaseCancellationModule {}
