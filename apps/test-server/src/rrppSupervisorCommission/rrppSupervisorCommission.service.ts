import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppSupervisorCommissionServiceBase } from "./base/rrppSupervisorCommission.service.base";

@Injectable()
export class RrppSupervisorCommissionService extends RrppSupervisorCommissionServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
