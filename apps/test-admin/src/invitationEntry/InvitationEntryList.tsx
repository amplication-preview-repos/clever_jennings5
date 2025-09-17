import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  ReferenceField,
  TextField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { ENTRY_TITLE_FIELD } from "../entry/EntryTitle";
import { INVITATIONCONFIG_TITLE_FIELD } from "../invitationConfig/InvitationConfigTitle";

export const InvitationEntryList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"InvitationEntries"}
      perPage={50}
      pagination={<Pagination />}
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
        <TextField label="Sent At" source="sentAt" />{" "}
      </Datagrid>
    </List>
  );
};
