import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppCommissionService } from "./rrppCommission.service";
import { RrppCommissionControllerBase } from "./base/rrppCommission.controller.base";

@swagger.ApiTags("rrppCommissions")
@common.Controller("rrppCommissions")
export class RrppCommissionController extends RrppCommissionControllerBase {
  constructor(protected readonly service: RrppCommissionService) {
    super(service);
  }
}
