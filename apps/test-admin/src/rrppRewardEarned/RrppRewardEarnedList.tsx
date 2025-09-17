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
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { RRPPREWARDCONFIG_TITLE_FIELD } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppRewardEarnedList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"RrppRewardEarneds"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <DateField source="createdAt" label="Created At" />
        <DateField source="earnedAt" label="Earned At" />
        <TextField label="Earned Quantity" source="earnedQuantity" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <TextField label="Redeemed Quantity" source="redeemedQuantity" />
        <ReferenceField
          label="Reward Config"
          source="rrpprewardconfig.id"
          reference="RrppRewardConfig"
        >
          <TextField source={RRPPREWARDCONFIG_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Status" source="status" />
        <TextField label="Validated At" source="validatedAt" />{" "}
      </Datagrid>
    </List>
  );
};
