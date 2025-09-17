import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const PriceTierList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"PriceTiers"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <DateField source="createdAt" label="Created At" />
        <TextField label="End Date" source="endDate" />
        <TextField label="ID" source="id" />
        <TextField label="Name" source="name" />
        <TextField label="Price" source="price" />
        <TextField label="Quantity From" source="quantityFrom" />
        <TextField label="Quantity To" source="quantityTo" />
        <TextField label="Start Date" source="startDate" />
        <TextField label="Status" source="status" />
        <ReferenceField
          label="Ticket Type"
          source="tickettype.id"
          reference="TicketType"
        >
          <TextField source={TICKETTYPE_TITLE_FIELD} />
        </ReferenceField>{" "}
      </Datagrid>
    </List>
  );
};
