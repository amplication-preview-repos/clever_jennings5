import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { TicketEntryService } from "./ticketEntry.service";
import { TicketEntryControllerBase } from "./base/ticketEntry.controller.base";

@swagger.ApiTags("ticketEntries")
@common.Controller("ticketEntries")
export class TicketEntryController extends TicketEntryControllerBase {
  constructor(protected readonly service: TicketEntryService) {
    super(service);
  }
}
