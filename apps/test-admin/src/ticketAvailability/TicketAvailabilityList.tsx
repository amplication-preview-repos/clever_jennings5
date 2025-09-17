import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  TextField,
  ReferenceField,
  DateField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const TicketAvailabilityList = (
  props: ListProps
): React.ReactElement => {
  return (
    <List
      {...props}
      title={"TicketAvailabilities"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField label="Available" source="available" />
        <TextField label="ID" source="id" />
        <TextField label="Reserved" source="reserved" />
        <TextField label="Sold" source="sold" />
        <ReferenceField
          label="Ticket Type"
          source="tickettype.id"
          reference="TicketType"
        >
          <TextField source={TICKETTYPE_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
