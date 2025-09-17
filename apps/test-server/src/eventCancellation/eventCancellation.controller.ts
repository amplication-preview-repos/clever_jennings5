import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { EventCancellationService } from "./eventCancellation.service";
import { EventCancellationControllerBase } from "./base/eventCancellation.controller.base";

@swagger.ApiTags("eventCancellations")
@common.Controller("eventCancellations")
export class EventCancellationController extends EventCancellationControllerBase {
  constructor(protected readonly service: EventCancellationService) {
    super(service);
  }
}
