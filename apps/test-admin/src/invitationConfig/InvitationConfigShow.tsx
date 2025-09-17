import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
  BooleanField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { ENTRY_TITLE_FIELD } from "../entry/EntryTitle";
import { INVITATIONCONFIG_TITLE_FIELD } from "./InvitationConfigTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const InvitationConfigShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="Description" source="description" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <TextField label="Max Invitations" source="maxInvitations" />
        <TextField label="Name" source="name" />
        <BooleanField label="Requires Approval" source="requiresApproval" />
        <TextField label="Status" source="status" />
        <ReferenceField
          label="Ticket Type"
          source="tickettype.id"
          reference="TicketType"
        >
          <TextField source={TICKETTYPE_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Valid From" source="validFrom" />
        <TextField label="Valid Until" source="validUntil" />
        <ReferenceManyField
          reference="InvitationEntry"
          target="invitationConfigId"
          label="InvitationEntries"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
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
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
