import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppLiquidationService } from "./rrppLiquidation.service";
import { RrppLiquidationControllerBase } from "./base/rrppLiquidation.controller.base";

@swagger.ApiTags("rrppLiquidations")
@common.Controller("rrppLiquidations")
export class RrppLiquidationController extends RrppLiquidationControllerBase {
  constructor(protected readonly service: RrppLiquidationService) {
    super(service);
  }
}
