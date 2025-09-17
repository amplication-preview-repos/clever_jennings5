import { EntryWhereUniqueInput } from "../entry/EntryWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { InvitationConfigWhereUniqueInput } from "../invitationConfig/InvitationConfigWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type InvitationEntryWhereInput = {
  entry?: EntryWhereUniqueInput;
  id?: StringFilter;
  invitationConfig?: InvitationConfigWhereUniqueInput;
  inviterEmail?: StringFilter;
  redeemedAt?: DateTimeNullableFilter;
  sentAt?: DateTimeNullableFilter;
};
