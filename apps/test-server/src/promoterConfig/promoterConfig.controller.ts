import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { PromoterConfigService } from "./promoterConfig.service";
import { PromoterConfigControllerBase } from "./base/promoterConfig.controller.base";

@swagger.ApiTags("promoterConfigs")
@common.Controller("promoterConfigs")
export class PromoterConfigController extends PromoterConfigControllerBase {
  constructor(protected readonly service: PromoterConfigService) {
    super(service);
  }
}
