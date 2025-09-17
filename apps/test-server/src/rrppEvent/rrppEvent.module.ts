import { Module } from "@nestjs/common";
import { RrppEventModuleBase } from "./base/rrppEvent.module.base";
import { RrppEventService } from "./rrppEvent.service";
import { RrppEventController } from "./rrppEvent.controller";
import { RrppEventResolver } from "./rrppEvent.resolver";

@Module({
  imports: [RrppEventModuleBase],
  controllers: [RrppEventController],
  providers: [RrppEventService, RrppEventResolver],
  exports: [RrppEventService],
})
export class RrppEventModule {}
