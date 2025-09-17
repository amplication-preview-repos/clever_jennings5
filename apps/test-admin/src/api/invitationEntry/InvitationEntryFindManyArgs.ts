import { InvitationEntryWhereInput } from "./InvitationEntryWhereInput";
import { InvitationEntryOrderByInput } from "./InvitationEntryOrderByInput";

export type InvitationEntryFindManyArgs = {
  where?: InvitationEntryWhereInput;
  orderBy?: Array<InvitationEntryOrderByInput>;
  skip?: number;
  take?: number;
};
