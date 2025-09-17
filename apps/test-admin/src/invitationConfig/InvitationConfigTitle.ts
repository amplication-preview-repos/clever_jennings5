import { InvitationConfig as TInvitationConfig } from "../api/invitationConfig/InvitationConfig";

export const INVITATIONCONFIG_TITLE_FIELD = "name";

export const InvitationConfigTitle = (record: TInvitationConfig): string => {
  return record.name?.toString() || String(record.id);
};
