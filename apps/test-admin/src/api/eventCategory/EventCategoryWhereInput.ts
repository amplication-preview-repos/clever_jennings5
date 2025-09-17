import { StringFilter } from "../../util/StringFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { EventListRelationFilter } from "../event/EventListRelationFilter";

export type EventCategoryWhereInput = {
  color?: StringFilter;
  createdAt?: DateTimeFilter;
  description?: StringNullableFilter;
  events?: EventListRelationFilter;
  icon?: StringNullableFilter;
  id?: StringFilter;
  name?: StringFilter;
};
