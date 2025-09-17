import { Module } from "@nestjs/common";
import { TicketAvailabilityModuleBase } from "./base/ticketAvailability.module.base";
import { TicketAvailabilityService } from "./ticketAvailability.service";
import { TicketAvailabilityController } from "./ticketAvailability.controller";
import { TicketAvailabilityResolver } from "./ticketAvailability.resolver";

@Module({
  imports: [TicketAvailabilityModuleBase],
  controllers: [TicketAvailabilityController],
  providers: [TicketAvailabilityService, TicketAvailabilityResolver],
  exports: [TicketAvailabilityService],
})
export class TicketAvailabilityModule {}
