import { RrppSupervisorLiquidation as TRrppSupervisorLiquidation } from "../api/rrppSupervisorLiquidation/RrppSupervisorLiquidation";

export const RRPPSUPERVISORLIQUIDATION_TITLE_FIELD = "reference";

export const RrppSupervisorLiquidationTitle = (
  record: TRrppSupervisorLiquidation
): string => {
  return record.reference?.toString() || String(record.id);
};
