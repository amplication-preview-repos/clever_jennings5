import { EventCategoryWhereInput } from "./EventCategoryWhereInput";
import { EventCategoryOrderByInput } from "./EventCategoryOrderByInput";

export type EventCategoryFindManyArgs = {
  where?: EventCategoryWhereInput;
  orderBy?: Array<EventCategoryOrderByInput>;
  skip?: number;
  take?: number;
};
