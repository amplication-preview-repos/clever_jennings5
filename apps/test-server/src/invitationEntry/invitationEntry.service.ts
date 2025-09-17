import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { InvitationEntryServiceBase } from "./base/invitationEntry.service.base";

@Injectable()
export class InvitationEntryService extends InvitationEntryServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
