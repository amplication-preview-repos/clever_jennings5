import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppPromoterService } from "./rrppPromoter.service";
import { RrppPromoterControllerBase } from "./base/rrppPromoter.controller.base";

@swagger.ApiTags("rrppPromoters")
@common.Controller("rrppPromoters")
export class RrppPromoterController extends RrppPromoterControllerBase {
  constructor(protected readonly service: RrppPromoterService) {
    super(service);
  }
}
