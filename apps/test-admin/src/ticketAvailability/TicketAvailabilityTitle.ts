import { TicketAvailability as TTicketAvailability } from "../api/ticketAvailability/TicketAvailability";

export const TICKETAVAILABILITY_TITLE_FIELD = "id";

export const TicketAvailabilityTitle = (
  record: TTicketAvailability
): string => {
  return record.id?.toString() || String(record.id);
};
