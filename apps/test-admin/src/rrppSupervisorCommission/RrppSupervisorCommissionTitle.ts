import { RrppSupervisorCommission as TRrppSupervisorCommission } from "../api/rrppSupervisorCommission/RrppSupervisorCommission";

export const RRPPSUPERVISORCOMMISSION_TITLE_FIELD = "id";

export const RrppSupervisorCommissionTitle = (
  record: TRrppSupervisorCommission
): string => {
  return record.id?.toString() || String(record.id);
};
