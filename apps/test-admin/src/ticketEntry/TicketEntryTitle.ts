import { TicketEntry as TTicketEntry } from "../api/ticketEntry/TicketEntry";

export const TICKETENTRY_TITLE_FIELD = "id";

export const TicketEntryTitle = (record: TTicketEntry): string => {
  return record.id?.toString() || String(record.id);
};
