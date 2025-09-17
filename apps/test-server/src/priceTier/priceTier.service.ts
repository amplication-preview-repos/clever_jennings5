import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { PriceTierServiceBase } from "./base/priceTier.service.base";

@Injectable()
export class PriceTierService extends PriceTierServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
