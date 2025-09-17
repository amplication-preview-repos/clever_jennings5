import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  TextField,
  DateField,
  ReferenceField,
  BooleanField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { INVITATIONENTRY_TITLE_FIELD } from "../invitationEntry/InvitationEntryTitle";
import { TICKETENTRY_TITLE_FIELD } from "../ticketEntry/TicketEntryTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const EntryList = (props: ListProps): React.ReactElement => {
  return (
    <List {...props} title={"Entries"} perPage={50} pagination={<Pagination />}>
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField label="Attendee Dni" source="attendeeDni" />
        <TextField label="Attendee Email" source="attendeeEmail" />
        <TextField label="Attendee First Name" source="attendeeFirstName" />
        <TextField label="Attendee Last Name" source="attendeeLastName" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="Entry Code" source="entryCode" />
        <TextField label="Entry Type" source="entryType" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <ReferenceField
          label="Invitation Entry"
          source="invitationentry.id"
          reference="InvitationEntry"
        >
          <TextField source={INVITATIONENTRY_TITLE_FIELD} />
        </ReferenceField>
        <BooleanField label="Is Validated" source="isValidated" />
        <TextField label="Qr Code" source="qrCode" />
        <TextField label="Status" source="status" />
        <ReferenceField
          label="Ticket Entry"
          source="ticketentry.id"
          reference="TicketEntry"
        >
          <TextField source={TICKETENTRY_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField
          label="Ticket Type"
          source="tickettype.id"
          reference="TicketType"
        >
          <TextField source={TICKETTYPE_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />
        <TextField label="Validated At" source="validatedAt" />{" "}
      </Datagrid>
    </List>
  );
};
