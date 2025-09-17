import { InvitationEntry as TInvitationEntry } from "../api/invitationEntry/InvitationEntry";

export const INVITATIONENTRY_TITLE_FIELD = "inviterEmail";

export const InvitationEntryTitle = (record: TInvitationEntry): string => {
  return record.inviterEmail?.toString() || String(record.id);
};
