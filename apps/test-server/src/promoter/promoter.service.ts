import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { PromoterServiceBase } from "./base/promoter.service.base";

@Injectable()
export class PromoterService extends PromoterServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
