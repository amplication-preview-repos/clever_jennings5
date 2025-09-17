import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppEventServiceBase } from "./base/rrppEvent.service.base";

@Injectable()
export class RrppEventService extends RrppEventServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
