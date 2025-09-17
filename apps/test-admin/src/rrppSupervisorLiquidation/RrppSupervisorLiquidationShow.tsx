import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppSupervisorLiquidationShow = (
  props: ShowProps
): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <TextField label="Net Amount To Pay" source="netAmountToPay" />
        <TextField label="Period End" source="periodEnd" />
        <TextField label="Period Start" source="periodStart" />
        <TextField label="Processed At" source="processedAt" />
        <TextField label="Reference" source="reference" />
        <TextField label="Status" source="status" />
        <ReferenceField label="Supervisor" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <TextField
          label="Total Subordinate Sales"
          source="totalSubordinateSales"
        />
        <TextField
          label="Total Supervisor Commission"
          source="totalSupervisorCommission"
        />
      </SimpleShowLayout>
    </Show>
  );
};
