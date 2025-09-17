import { InvitationConfigWhereInput } from "./InvitationConfigWhereInput";
import { InvitationConfigOrderByInput } from "./InvitationConfigOrderByInput";

export type InvitationConfigFindManyArgs = {
  where?: InvitationConfigWhereInput;
  orderBy?: Array<InvitationConfigOrderByInput>;
  skip?: number;
  take?: number;
};
