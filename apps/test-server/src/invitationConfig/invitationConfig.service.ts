import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { InvitationConfigServiceBase } from "./base/invitationConfig.service.base";

@Injectable()
export class InvitationConfigService extends InvitationConfigServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
