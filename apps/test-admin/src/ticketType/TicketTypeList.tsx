import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  ReferenceField,
  TextField,
  DateField,
  BooleanField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { TICKETAVAILABILITY_TITLE_FIELD } from "../ticketAvailability/TicketAvailabilityTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";

export const TicketTypeList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"TicketTypes"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <ReferenceField
          label="Availability"
          source="ticketavailability.id"
          reference="TicketAvailability"
        >
          <TextField source={TICKETAVAILABILITY_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Base Price" source="basePrice" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="Description" source="description" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <BooleanField label="Is Nominative" source="isNominative" />
        <TextField label="Max Purchase Date" source="maxPurchaseDate" />
        <TextField label="Name" source="name" />
        <TextField label="Status" source="status" />
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
