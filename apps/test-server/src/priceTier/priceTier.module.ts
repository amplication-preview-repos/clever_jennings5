import { Module } from "@nestjs/common";
import { PriceTierModuleBase } from "./base/priceTier.module.base";
import { PriceTierService } from "./priceTier.service";
import { PriceTierController } from "./priceTier.controller";
import { PriceTierResolver } from "./priceTier.resolver";

@Module({
  imports: [PriceTierModuleBase],
  controllers: [PriceTierController],
  providers: [PriceTierService, PriceTierResolver],
  exports: [PriceTierService],
})
export class PriceTierModule {}
