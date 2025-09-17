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
import { PURCHASE_TITLE_FIELD } from "../purchase/PurchaseTitle";

export const TicketEntryList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"TicketEntries"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <ReferenceField label="Entry" source="entry.id" reference="Entry">
          <TextField source={ENTRY_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <TextField label="Price Paid" source="pricePaid" />
        <ReferenceField
          label="Purchase"
          source="purchase.id"
          reference="Purchase"
        >
          <TextField source={PURCHASE_TITLE_FIELD} />
        </ReferenceField>{" "}
      </Datagrid>
    </List>
  );
};
