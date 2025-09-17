import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  TextField,
  DateField,
  ReferenceManyField,
  Datagrid,
  ReferenceField,
} from "react-admin";

import { EVENTCATEGORY_TITLE_FIELD } from "./EventCategoryTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";

export const EventCategoryShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <TextField label="Color" source="color" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="Description" source="description" />
        <TextField label="Icon" source="icon" />
        <TextField label="ID" source="id" />
        <TextField label="Name" source="name" />
        <ReferenceManyField
          reference="Event"
          target="categoryId"
          label="Events"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Category"
              source="eventcategory.id"
              reference="EventCategory"
            >
              <TextField source={EVENTCATEGORY_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="createdAt" label="Created At" />
            <TextField label="Description" source="description" />
            <TextField label="End Date" source="endDate" />
            <TextField label="Event Type" source="eventType" />
            <TextField label="ID" source="id" />
            <TextField label="Main Image Url" source="mainImageUrl" />
            <TextField
              label="Max Tickets Per Purchase"
              source="maxTicketsPerPurchase"
            />
            <TextField label="Name" source="name" />
            <ReferenceField
              label="Promoter"
              source="promoter.id"
              reference="Promoter"
            >
              <TextField source={PROMOTER_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Publication Date" source="publicationDate" />
            <TextField label="Sales End Date" source="salesEndDate" />
            <TextField label="Start Date" source="startDate" />
            <TextField label="Status" source="status" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="Visibility" source="visibility" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
