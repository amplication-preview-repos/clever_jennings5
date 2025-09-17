import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { TicketAvailabilityService } from "./ticketAvailability.service";
import { TicketAvailabilityControllerBase } from "./base/ticketAvailability.controller.base";

@swagger.ApiTags("ticketAvailabilities")
@common.Controller("ticketAvailabilities")
export class TicketAvailabilityController extends TicketAvailabilityControllerBase {
  constructor(protected readonly service: TicketAvailabilityService) {
    super(service);
  }
}
