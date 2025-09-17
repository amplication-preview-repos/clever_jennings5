import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { TicketTypeServiceBase } from "./base/ticketType.service.base";

@Injectable()
export class TicketTypeService extends TicketTypeServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
