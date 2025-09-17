import { EventUpdateManyWithoutEventCategoriesInput } from "./EventUpdateManyWithoutEventCategoriesInput";

export type EventCategoryUpdateInput = {
  color?: string;
  description?: string | null;
  events?: EventUpdateManyWithoutEventCategoriesInput;
  icon?: string | null;
  name?: string;
};
