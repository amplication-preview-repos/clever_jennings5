import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppRewardService } from "./rrppReward.service";
import { RrppRewardControllerBase } from "./base/rrppReward.controller.base";

@swagger.ApiTags("rrppRewards")
@common.Controller("rrppRewards")
export class RrppRewardController extends RrppRewardControllerBase {
  constructor(protected readonly service: RrppRewardService) {
    super(service);
  }
}
