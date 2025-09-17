import { Module } from "@nestjs/common";
import { EventCategoryModuleBase } from "./base/eventCategory.module.base";
import { EventCategoryService } from "./eventCategory.service";
import { EventCategoryController } from "./eventCategory.controller";
import { EventCategoryResolver } from "./eventCategory.resolver";

@Module({
  imports: [EventCategoryModuleBase],
  controllers: [EventCategoryController],
  providers: [EventCategoryService, EventCategoryResolver],
  exports: [EventCategoryService],
})
export class EventCategoryModule {}
