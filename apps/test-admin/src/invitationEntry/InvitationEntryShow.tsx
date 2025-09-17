import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  ReferenceField,
  TextField,
} from "react-admin";
import { ENTRY_TITLE_FIELD } from "../entry/EntryTitle";
import { INVITATIONCONFIG_TITLE_FIELD } from "../invitationConfig/InvitationConfigTitle";

export const InvitationEntryShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <ReferenceField label="Entry" source="entry.id" reference="Entry">
          <TextField source={ENTRY_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <ReferenceField
          label="Invitation Config"
          source="invitationconfig.id"
          reference="InvitationConfig"
        >
          <TextField source={INVITATIONCONFIG_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Inviter Email" source="inviterEmail" />
        <TextField label="Redeemed At" source="redeemedAt" />
        <TextField label="Sent At" source="sentAt" />
      </SimpleShowLayout>
    </Show>
  );
};
