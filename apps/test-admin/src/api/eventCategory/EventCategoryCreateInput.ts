import { EventCreateNestedManyWithoutEventCategoriesInput } from "./EventCreateNestedManyWithoutEventCategoriesInput";

export type EventCategoryCreateInput = {
  color: string;
  description?: string | null;
  events?: EventCreateNestedManyWithoutEventCategoriesInput;
  icon?: string | null;
  name: string;
};
