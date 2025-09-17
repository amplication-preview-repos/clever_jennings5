import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  SelectInput,
  ReferenceInput,
  BooleanInput,
  DateTimeInput,
} from "react-admin";

import { EventTitle } from "../event/EventTitle";
import { InvitationEntryTitle } from "../invitationEntry/InvitationEntryTitle";
import { TicketEntryTitle } from "../ticketEntry/TicketEntryTitle";
import { TicketTypeTitle } from "../ticketType/TicketTypeTitle";

export const EntryCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="Attendee Dni" source="attendeeDni" />
        <TextInput label="Attendee Email" source="attendeeEmail" />
        <TextInput label="Attendee First Name" source="attendeeFirstName" />
        <TextInput label="Attendee Last Name" source="attendeeLastName" />
        <TextInput label="Entry Code" source="entryCode" />
        <SelectInput
          source="entryType"
          label="Entry Type"
          choices={[
            { label: "paid_online", value: "paid_online" },
            { label: "paid_physical", value: "paid_physical" },
            { label: "invitation", value: "invitation" },
            { label: "complimentary", value: "complimentary" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="invitationEntry.id"
          reference="InvitationEntry"
          label="Invitation Entry"
        >
          <SelectInput optionText={InvitationEntryTitle} />
        </ReferenceInput>
        <BooleanInput label="Is Validated" source="isValidated" />
        <TextInput label="Qr Code" source="qrCode" />
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "active", value: "active" },
            { label: "cancelled", value: "cancelled" },
            { label: "refunded", value: "refunded" },
            { label: "expired", value: "expired" },
            { label: "redeemed", value: "redeemed" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <ReferenceInput
          source="ticketEntry.id"
          reference="TicketEntry"
          label="Ticket Entry"
        >
          <SelectInput optionText={TicketEntryTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="ticketType.id"
          reference="TicketType"
          label="Ticket Type"
        >
          <SelectInput optionText={TicketTypeTitle} />
        </ReferenceInput>
        <DateTimeInput label="Validated At" source="validatedAt" />
      </SimpleForm>
    </Create>
  );
};
