import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { InvitationConfigService } from "./invitationConfig.service";
import { InvitationConfigControllerBase } from "./base/invitationConfig.controller.base";

@swagger.ApiTags("invitationConfigs")
@common.Controller("invitationConfigs")
export class InvitationConfigController extends InvitationConfigControllerBase {
  constructor(protected readonly service: InvitationConfigService) {
    super(service);
  }
}
