import { RrppRewardEarned as TRrppRewardEarned } from "../api/rrppRewardEarned/RrppRewardEarned";

export const RRPPREWARDEARNED_TITLE_FIELD = "id";

export const RrppRewardEarnedTitle = (record: TRrppRewardEarned): string => {
  return record.id?.toString() || String(record.id);
};
