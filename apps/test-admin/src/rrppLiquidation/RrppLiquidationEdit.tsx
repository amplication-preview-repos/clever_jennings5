import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  SelectInput,
  NumberInput,
  DateTimeInput,
  TextInput,
  ReferenceInput,
} from "react-admin";

import { RrppTitle } from "../rrpp/RrppTitle";

export const RrppLiquidationEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <SelectInput
          source="liquidationType"
          label="Liquidation Type"
          choices={[
            { label: "direct", value: "direct" },
            { label: "supervised", value: "supervised" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <NumberInput label="Net Amount To Pay" source="netAmountToPay" />
        <DateTimeInput label="Period End" source="periodEnd" />
        <DateTimeInput label="Period Start" source="periodStart" />
        <DateTimeInput label="Processed At" source="processedAt" />
        <TextInput label="Reference" source="reference" />
        <ReferenceInput source="rrpp.id" reference="Rrpp" label="Rrpp">
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="supervisor.id"
          reference="Rrpp"
          label="Supervisor"
        >
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <NumberInput
          label="Total Commission Amount"
          source="totalCommissionAmount"
        />
        <NumberInput label="Total Sales Amount" source="totalSalesAmount" />
      </SimpleForm>
    </Edit>
  );
};
