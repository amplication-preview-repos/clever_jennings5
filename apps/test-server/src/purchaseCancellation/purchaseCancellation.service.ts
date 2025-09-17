import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { PurchaseCancellationServiceBase } from "./base/purchaseCancellation.service.base";

@Injectable()
export class PurchaseCancellationService extends PurchaseCancellationServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
