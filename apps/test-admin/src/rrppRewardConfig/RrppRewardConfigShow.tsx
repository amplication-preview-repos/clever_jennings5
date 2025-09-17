import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
  BooleanField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { RRPPREWARDCONFIG_TITLE_FIELD } from "./RrppRewardConfigTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppRewardConfigShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <TextField label="Valid Until" source="validUntil" />
        <ReferenceManyField
          reference="RrppReward"
          target="configId"
          label="RrppRewards"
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
            <TextField label="Validated At" source="validatedAt" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppRewardEarned"
          target="rewardConfigId"
          label="RrppRewardEarneds"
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
            <TextField label="Validated At" source="validatedAt" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
