import { Module } from "@nestjs/common";
import { RrppModuleBase } from "./base/rrpp.module.base";
import { RrppService } from "./rrpp.service";
import { RrppController } from "./rrpp.controller";
import { RrppResolver } from "./rrpp.resolver";

@Module({
  imports: [RrppModuleBase],
  controllers: [RrppController],
  providers: [RrppService, RrppResolver],
  exports: [RrppService],
})
export class RrppModule {}
