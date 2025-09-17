import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  DateField,
  TextField,
  ReferenceField,
  BooleanField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const InvitationConfigList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"InvitationConfigs"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <TextField label="Valid Until" source="validUntil" />{" "}
      </Datagrid>
    </List>
  );
};
