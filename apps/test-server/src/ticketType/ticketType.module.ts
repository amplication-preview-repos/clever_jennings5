import { Module } from "@nestjs/common";
import { TicketTypeModuleBase } from "./base/ticketType.module.base";
import { TicketTypeService } from "./ticketType.service";
import { TicketTypeController } from "./ticketType.controller";
import { TicketTypeResolver } from "./ticketType.resolver";

@Module({
  imports: [TicketTypeModuleBase],
  controllers: [TicketTypeController],
  providers: [TicketTypeService, TicketTypeResolver],
  exports: [TicketTypeService],
})
export class TicketTypeModule {}
