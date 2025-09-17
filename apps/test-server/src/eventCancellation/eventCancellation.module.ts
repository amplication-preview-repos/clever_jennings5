import { Module } from "@nestjs/common";
import { EventCancellationModuleBase } from "./base/eventCancellation.module.base";
import { EventCancellationService } from "./eventCancellation.service";
import { EventCancellationController } from "./eventCancellation.controller";
import { EventCancellationResolver } from "./eventCancellation.resolver";

@Module({
  imports: [EventCancellationModuleBase],
  controllers: [EventCancellationController],
  providers: [EventCancellationService, EventCancellationResolver],
  exports: [EventCancellationService],
})
export class EventCancellationModule {}
