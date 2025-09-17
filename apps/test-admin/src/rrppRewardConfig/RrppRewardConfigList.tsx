import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  DateField,
  TextField,
  ReferenceField,
  BooleanField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";

export const RrppRewardConfigList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"RrppRewardConfigs"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <DateField source="createdAt" label="Created At" />
        <TextField label="Description" source="description" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <TextField label="Max Quantity" source="maxQuantity" />
        <TextField label="Min Sales Required" source="minSalesRequired" />
        <BooleanField label="Requires Approval" source="requiresApproval" />
        <TextField label="Reward Type" source="rewardType" />
        <TextField label="Reward Value" source="rewardValue" />
        <TextField label="Status" source="status" />
        <TextField label="Valid From" source="validFrom" />
        <TextField label="Valid Until" source="validUntil" />{" "}
      </Datagrid>
    </List>
  );
};
