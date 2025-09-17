import { Entry } from "../entry/Entry";
import { InvitationConfig } from "../invitationConfig/InvitationConfig";

export type InvitationEntry = {
  entry?: Entry;
  id: string;
  invitationConfig?: InvitationConfig | null;
  inviterEmail: string;
  redeemedAt: Date | null;
  sentAt: Date | null;
};
