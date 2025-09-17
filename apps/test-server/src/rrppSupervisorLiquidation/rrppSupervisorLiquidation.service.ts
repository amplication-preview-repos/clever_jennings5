import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppSupervisorLiquidationServiceBase } from "./base/rrppSupervisorLiquidation.service.base";

@Injectable()
export class RrppSupervisorLiquidationService extends RrppSupervisorLiquidationServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
