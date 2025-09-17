import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppRewardConfigServiceBase } from "./base/rrppRewardConfig.service.base";

@Injectable()
export class RrppRewardConfigService extends RrppRewardConfigServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
