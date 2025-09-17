import { RrppReward as TRrppReward } from "../api/rrppReward/RrppReward";

export const RRPPREWARD_TITLE_FIELD = "id";

export const RrppRewardTitle = (record: TRrppReward): string => {
  return record.id?.toString() || String(record.id);
};
