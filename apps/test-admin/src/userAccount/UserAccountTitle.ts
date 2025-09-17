import { UserAccount as TUserAccount } from "../api/userAccount/UserAccount";

export const USERACCOUNT_TITLE_FIELD = "firstName";

export const UserAccountTitle = (record: TUserAccount): string => {
  return record.firstName?.toString() || String(record.id);
};
