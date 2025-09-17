import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppRewardEarnedServiceBase } from "./base/rrppRewardEarned.service.base";

@Injectable()
export class RrppRewardEarnedService extends RrppRewardEarnedServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
