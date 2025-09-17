import { Entry as TEntry } from "../api/entry/Entry";

export const ENTRY_TITLE_FIELD = "attendeeFirstName";

export const EntryTitle = (record: TEntry): string => {
  return record.attendeeFirstName?.toString() || String(record.id);
};
