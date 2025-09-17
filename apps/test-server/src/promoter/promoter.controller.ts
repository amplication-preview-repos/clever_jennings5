import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { PromoterService } from "./promoter.service";
import { PromoterControllerBase } from "./base/promoter.controller.base";

@swagger.ApiTags("promoters")
@common.Controller("promoters")
export class PromoterController extends PromoterControllerBase {
  constructor(protected readonly service: PromoterService) {
    super(service);
  }
}
