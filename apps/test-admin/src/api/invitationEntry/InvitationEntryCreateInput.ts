import { EntryWhereUniqueInput } from "../entry/EntryWhereUniqueInput";
import { InvitationConfigWhereUniqueInput } from "../invitationConfig/InvitationConfigWhereUniqueInput";

export type InvitationEntryCreateInput = {
  entry: EntryWhereUniqueInput;
  invitationConfig?: InvitationConfigWhereUniqueInput | null;
  inviterEmail: string;
  redeemedAt?: Date | null;
  sentAt?: Date | null;
};
