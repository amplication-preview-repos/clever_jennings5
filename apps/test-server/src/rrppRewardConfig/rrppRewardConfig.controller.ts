import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { RrppRewardConfigService } from "./rrppRewardConfig.service";
import { RrppRewardConfigControllerBase } from "./base/rrppRewardConfig.controller.base";

@swagger.ApiTags("rrppRewardConfigs")
@common.Controller("rrppRewardConfigs")
export class RrppRewardConfigController extends RrppRewardConfigControllerBase {
  constructor(protected readonly service: RrppRewardConfigService) {
    super(service);
  }
}
