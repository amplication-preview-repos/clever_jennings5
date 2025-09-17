import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppPromoterServiceBase } from "./base/rrppPromoter.service.base";

@Injectable()
export class RrppPromoterService extends RrppPromoterServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
