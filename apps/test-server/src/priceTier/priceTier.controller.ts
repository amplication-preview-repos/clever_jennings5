import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { PriceTierService } from "./priceTier.service";
import { PriceTierControllerBase } from "./base/priceTier.controller.base";

@swagger.ApiTags("priceTiers")
@common.Controller("priceTiers")
export class PriceTierController extends PriceTierControllerBase {
  constructor(protected readonly service: PriceTierService) {
    super(service);
  }
}
