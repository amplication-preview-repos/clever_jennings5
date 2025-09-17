import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  NumberInput,
} from "react-admin";
import { EntryTitle } from "../entry/EntryTitle";
import { PurchaseTitle } from "../purchase/PurchaseTitle";

export const TicketEntryCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="entry.id" reference="Entry" label="Entry">
          <SelectInput optionText={EntryTitle} />
        </ReferenceInput>
        <NumberInput label="Price Paid" source="pricePaid" />
        <ReferenceInput
          source="purchase.id"
          reference="Purchase"
          label="Purchase"
        >
          <SelectInput optionText={PurchaseTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
