import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  ReferenceInput,
  SelectInput,
  DateTimeInput,
} from "react-admin";

import { EventTitle } from "../event/EventTitle";
import { TicketTypeTitle } from "../ticketType/TicketTypeTitle";

export const InvitationEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="Attendee Name" source="attendeeName" />
        <TextInput label="Code" source="code" />
        <TextInput label="Email" source="email" />
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <DateTimeInput label="Redeemed At" source="redeemedAt" />
        <DateTimeInput label="Sent At" source="sentAt" />
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "pending", value: "pending" },
            { label: "sent", value: "sent" },
            { label: "redeemed", value: "redeemed" },
            { label: "expired", value: "expired" },
            { label: "cancelled", value: "cancelled" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <ReferenceInput
          source="ticketType.id"
          reference="TicketType"
          label="Ticket Type"
        >
          <SelectInput optionText={TicketTypeTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Edit>
  );
};
