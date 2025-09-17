import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  NumberInput,
  DateTimeInput,
  TextInput,
  SelectInput,
  ReferenceInput,
} from "react-admin";

import { RrppTitle } from "../rrpp/RrppTitle";

export const RrppSupervisorLiquidationEdit = (
  props: EditProps
): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <NumberInput label="Net Amount To Pay" source="netAmountToPay" />
        <DateTimeInput label="Period End" source="periodEnd" />
        <DateTimeInput label="Period Start" source="periodStart" />
        <DateTimeInput label="Processed At" source="processedAt" />
        <TextInput label="Reference" source="reference" />
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "pending", value: "pending" },
            { label: "processed", value: "processed" },
            { label: "cancelled", value: "cancelled" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <ReferenceInput
          source="supervisor.id"
          reference="Rrpp"
          label="Supervisor"
        >
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <NumberInput
          label="Total Subordinate Sales"
          source="totalSubordinateSales"
        />
        <NumberInput
          label="Total Supervisor Commission"
          source="totalSupervisorCommission"
        />
      </SimpleForm>
    </Edit>
  );
};
