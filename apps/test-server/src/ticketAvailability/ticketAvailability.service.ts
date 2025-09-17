import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { TicketAvailabilityServiceBase } from "./base/ticketAvailability.service.base";

@Injectable()
export class TicketAvailabilityService extends TicketAvailabilityServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
