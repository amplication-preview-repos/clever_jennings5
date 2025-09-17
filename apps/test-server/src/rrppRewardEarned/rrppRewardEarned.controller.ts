import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppRewardEarnedService } from "./rrppRewardEarned.service";
import { RrppRewardEarnedControllerBase } from "./base/rrppRewardEarned.controller.base";

@swagger.ApiTags("rrppRewardEarneds")
@common.Controller("rrppRewardEarneds")
export class RrppRewardEarnedController extends RrppRewardEarnedControllerBase {
  constructor(protected readonly service: RrppRewardEarnedService) {
    super(service);
  }
}
