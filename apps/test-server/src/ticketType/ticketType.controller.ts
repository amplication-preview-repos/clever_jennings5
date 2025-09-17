import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { TicketTypeService } from "./ticketType.service";
import { TicketTypeControllerBase } from "./base/ticketType.controller.base";

@swagger.ApiTags("ticketTypes")
@common.Controller("ticketTypes")
export class TicketTypeController extends TicketTypeControllerBase {
  constructor(protected readonly service: TicketTypeService) {
    super(service);
  }
}
