import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { EventCancellationServiceBase } from "./base/eventCancellation.service.base";

@Injectable()
export class EventCancellationService extends EventCancellationServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
