import { RrppLiquidation as TRrppLiquidation } from "../api/rrppLiquidation/RrppLiquidation";

export const RRPPLIQUIDATION_TITLE_FIELD = "reference";

export const RrppLiquidationTitle = (record: TRrppLiquidation): string => {
  return record.reference?.toString() || String(record.id);
};
