import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RrppServiceBase } from "./base/rrpp.service.base";

@Injectable()
export class RrppService extends RrppServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
