import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppEventService } from "./rrppEvent.service";
import { RrppEventControllerBase } from "./base/rrppEvent.controller.base";

@swagger.ApiTags("rrppEvents")
@common.Controller("rrppEvents")
export class RrppEventController extends RrppEventControllerBase {
  constructor(protected readonly service: RrppEventService) {
    super(service);
  }
}
