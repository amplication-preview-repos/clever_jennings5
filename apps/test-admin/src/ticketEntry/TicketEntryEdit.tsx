import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  ReferenceInput,
  SelectInput,
  NumberInput,
} from "react-admin";
import { EntryTitle } from "../entry/EntryTitle";
import { PurchaseTitle } from "../purchase/PurchaseTitle";

export const TicketEntryEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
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
    </Edit>
  );
};
