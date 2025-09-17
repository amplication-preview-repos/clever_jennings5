import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { EventCategoryServiceBase } from "./base/eventCategory.service.base";

@Injectable()
export class EventCategoryService extends EventCategoryServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
