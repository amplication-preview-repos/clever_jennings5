import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  ReferenceInput,
  SelectInput,
  ReferenceArrayInput,
  SelectArrayInput,
  NumberInput,
  BooleanInput,
  DateTimeInput,
} from "react-admin";

import { EventTitle } from "../event/EventTitle";
import { InvitationEntryTitle } from "../invitationEntry/InvitationEntryTitle";
import { TicketTypeTitle } from "../ticketType/TicketTypeTitle";

export const InvitationConfigCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="Description" source="description" />
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <ReferenceArrayInput
          source="invitationEntries"
          reference="InvitationEntry"
        >
          <SelectArrayInput
            optionText={InvitationEntryTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <NumberInput step={1} label="Max Invitations" source="maxInvitations" />
        <TextInput label="Name" source="name" />
        <BooleanInput label="Requires Approval" source="requiresApproval" />
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "active", value: "active" },
            { label: "inactive", value: "inactive" },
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
        <DateTimeInput label="Valid From" source="validFrom" />
        <DateTimeInput label="Valid Until" source="validUntil" />
      </SimpleForm>
    </Create>
  );
};
