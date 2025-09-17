import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppRewardServiceBase } from "./base/rrppReward.service.base";

@Injectable()
export class RrppRewardService extends RrppRewardServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
