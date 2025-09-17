import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppSupervisorLiquidationService } from "./rrppSupervisorLiquidation.service";
import { RrppSupervisorLiquidationControllerBase } from "./base/rrppSupervisorLiquidation.controller.base";

@swagger.ApiTags("rrppSupervisorLiquidations")
@common.Controller("rrppSupervisorLiquidations")
export class RrppSupervisorLiquidationController extends RrppSupervisorLiquidationControllerBase {
  constructor(protected readonly service: RrppSupervisorLiquidationService) {
    super(service);
  }
}
