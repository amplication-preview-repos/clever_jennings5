import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppCommissionServiceBase } from "./base/rrppCommission.service.base";

@Injectable()
export class RrppCommissionService extends RrppCommissionServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
