import { TicketType as TTicketType } from "../api/ticketType/TicketType";

export const TICKETTYPE_TITLE_FIELD = "name";

export const TicketTypeTitle = (record: TTicketType): string => {
  return record.name?.toString() || String(record.id);
};
