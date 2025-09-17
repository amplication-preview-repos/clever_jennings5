import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  TextInput,
  DateTimeInput,
} from "react-admin";

import { EntryTitle } from "../entry/EntryTitle";
import { InvitationConfigTitle } from "../invitationConfig/InvitationConfigTitle";

export const InvitationEntryCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="entry.id" reference="Entry" label="Entry">
          <SelectInput optionText={EntryTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="invitationConfig.id"
          reference="InvitationConfig"
          label="Invitation Config"
        >
          <SelectInput optionText={InvitationConfigTitle} />
        </ReferenceInput>
        <TextInput label="Inviter Email" source="inviterEmail" />
        <DateTimeInput label="Redeemed At" source="redeemedAt" />
        <DateTimeInput label="Sent At" source="sentAt" />
      </SimpleForm>
    </Create>
  );
};
