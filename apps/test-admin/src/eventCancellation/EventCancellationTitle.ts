import { EventCancellation as TEventCancellation } from "../api/eventCancellation/EventCancellation";

export const EVENTCANCELLATION_TITLE_FIELD = "id";

export const EventCancellationTitle = (record: TEventCancellation): string => {
  return record.id?.toString() || String(record.id);
};
