import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppLiquidationServiceBase } from "./base/rrppLiquidation.service.base";

@Injectable()
export class RrppLiquidationService extends RrppLiquidationServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
