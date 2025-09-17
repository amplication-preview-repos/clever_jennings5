import { EventCategory as TEventCategory } from "../api/eventCategory/EventCategory";

export const EVENTCATEGORY_TITLE_FIELD = "name";

export const EventCategoryTitle = (record: TEventCategory): string => {
  return record.name?.toString() || String(record.id);
};
