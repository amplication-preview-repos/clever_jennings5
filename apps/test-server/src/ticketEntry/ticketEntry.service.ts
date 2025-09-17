import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { TicketEntryServiceBase } from "./base/ticketEntry.service.base";

@Injectable()
export class TicketEntryService extends TicketEntryServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
