import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppSupervisorCommissionService } from "./rrppSupervisorCommission.service";
import { RrppSupervisorCommissionControllerBase } from "./base/rrppSupervisorCommission.controller.base";

@swagger.ApiTags("rrppSupervisorCommissions")
@common.Controller("rrppSupervisorCommissions")
export class RrppSupervisorCommissionController extends RrppSupervisorCommissionControllerBase {
  constructor(protected readonly service: RrppSupervisorCommissionService) {
    super(service);
  }
}
