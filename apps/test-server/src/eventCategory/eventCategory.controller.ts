import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { EventCategoryService } from "./eventCategory.service";
import { EventCategoryControllerBase } from "./base/eventCategory.controller.base";

@swagger.ApiTags("eventCategories")
@common.Controller("eventCategories")
export class EventCategoryController extends EventCategoryControllerBase {
  constructor(protected readonly service: EventCategoryService) {
    super(service);
  }
}
