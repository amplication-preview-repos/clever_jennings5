import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppService } from "./rrpp.service";
import { RrppControllerBase } from "./base/rrpp.controller.base";

@swagger.ApiTags("rrpps")
@common.Controller("rrpps")
export class RrppController extends RrppControllerBase {
  constructor(protected readonly service: RrppService) {
    super(service);
  }
}
