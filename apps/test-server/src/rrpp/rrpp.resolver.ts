import * as graphql from "@nestjs/graphql";
import { RrppResolverBase } from "./base/rrpp.resolver.base";
import { Rrpp } from "./base/Rrpp";
import { RrppService } from "./rrpp.service";

@graphql.Resolver(() => Rrpp)
export class RrppResolver extends RrppResolverBase {
  constructor(protected readonly service: RrppService) {
    super(service);
  }
}
