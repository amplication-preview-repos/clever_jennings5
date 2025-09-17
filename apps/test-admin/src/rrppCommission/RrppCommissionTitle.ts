import { RrppCommission as TRrppCommission } from "../api/rrppCommission/RrppCommission";

export const RRPPCOMMISSION_TITLE_FIELD = "id";

export const RrppCommissionTitle = (record: TRrppCommission): string => {
  return record.id?.toString() || String(record.id);
};
