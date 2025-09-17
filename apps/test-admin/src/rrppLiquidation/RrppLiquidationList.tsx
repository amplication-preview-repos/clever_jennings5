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
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppLiquidationList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"RrppLiquidations"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <TextField label="Total Sales Amount" source="totalSalesAmount" />{" "}
      </Datagrid>
    </List>
  );
};
