import { Module } from "@nestjs/common";
import { TicketEntryModuleBase } from "./base/ticketEntry.module.base";
import { TicketEntryService } from "./ticketEntry.service";
import { TicketEntryController } from "./ticketEntry.controller";
import { TicketEntryResolver } from "./ticketEntry.resolver";

@Module({
  imports: [TicketEntryModuleBase],
  controllers: [TicketEntryController],
  providers: [TicketEntryService, TicketEntryResolver],
  exports: [TicketEntryService],
})
export class TicketEntryModule {}
