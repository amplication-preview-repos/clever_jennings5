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

export const RrppLiquidationShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <TextField label="Liquidation Type" source="liquidationType" />
        <TextField label="Net Amount To Pay" source="netAmountToPay" />
        <TextField label="Period End" source="periodEnd" />
        <TextField label="Period Start" source="periodStart" />
        <TextField label="Processed At" source="processedAt" />
        <TextField label="Reference" source="reference" />
        <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField label="Supervisor" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <TextField
          label="Total Commission Amount"
          source="totalCommissionAmount"
        />
        <TextField label="Total Sales Amount" source="totalSalesAmount" />
      </SimpleShowLayout>
    </Show>
  );
};
