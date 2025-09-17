import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  ReferenceField,
  TextField,
  DateField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { RRPPREWARDCONFIG_TITLE_FIELD } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppRewardList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"RrppRewards"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <ReferenceField
          label="Config Field"
          source="rrpprewardconfig.id"
          reference="RrppRewardConfig"
        >
          <TextField source={RRPPREWARDCONFIG_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="createdAt" label="Created At" />
        <DateField source="earnedAt" label="Earned At" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <TextField label="Quantity" source="quantity" />
        <TextField label="Redeemed Quantity" source="redeemedQuantity" />
        <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Status" source="status" />
        <TextField label="Validated At" source="validatedAt" />{" "}
      </Datagrid>
    </List>
  );
};
