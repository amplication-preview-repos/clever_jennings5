import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { PromoterConfigServiceBase } from "./base/promoterConfig.service.base";

@Injectable()
export class PromoterConfigService extends PromoterConfigServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
