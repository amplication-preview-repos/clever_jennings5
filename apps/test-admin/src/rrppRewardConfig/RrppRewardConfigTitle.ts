import { RrppRewardConfig as TRrppRewardConfig } from "../api/rrppRewardConfig/RrppRewardConfig";

export const RRPPREWARDCONFIG_TITLE_FIELD = "description";

export const RrppRewardConfigTitle = (record: TRrppRewardConfig): string => {
  return record.description?.toString() || String(record.id);
};
