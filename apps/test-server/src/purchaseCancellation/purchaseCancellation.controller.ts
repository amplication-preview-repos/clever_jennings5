import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { PurchaseCancellationService } from "./purchaseCancellation.service";
import { PurchaseCancellationControllerBase } from "./base/purchaseCancellation.controller.base";

@swagger.ApiTags("purchaseCancellations")
@common.Controller("purchaseCancellations")
export class PurchaseCancellationController extends PurchaseCancellationControllerBase {
  constructor(protected readonly service: PurchaseCancellationService) {
    super(service);
  }
}
