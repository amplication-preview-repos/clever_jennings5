import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { InvitationEntryService } from "./invitationEntry.service";
import { InvitationEntryControllerBase } from "./base/invitationEntry.controller.base";

@swagger.ApiTags("invitationEntries")
@common.Controller("invitationEntries")
export class InvitationEntryController extends InvitationEntryControllerBase {
  constructor(protected readonly service: InvitationEntryService) {
    super(service);
  }
}
