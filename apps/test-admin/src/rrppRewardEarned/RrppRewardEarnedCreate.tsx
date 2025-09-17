import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  NumberInput,
  ReferenceInput,
  SelectInput,
  DateTimeInput,
} from "react-admin";

import { EventTitle } from "../event/EventTitle";
import { RrppRewardConfigTitle } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { RrppTitle } from "../rrpp/RrppTitle";

export const RrppRewardEarnedCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <NumberInput step={1} label="Earned Quantity" source="earnedQuantity" />
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <NumberInput
          step={1}
          label="Redeemed Quantity"
          source="redeemedQuantity"
        />
        <ReferenceInput
          source="rewardConfig.id"
          reference="RrppRewardConfig"
          label="Reward Config"
        >
          <SelectInput optionText={RrppRewardConfigTitle} />
        </ReferenceInput>
        <ReferenceInput source="rrpp.id" reference="Rrpp" label="Rrpp">
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "earned", value: "earned" },
            { label: "redeemed", value: "redeemed" },
            { label: "expired", value: "expired" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <DateTimeInput label="Validated At" source="validatedAt" />
      </SimpleForm>
    </Create>
  );
};
