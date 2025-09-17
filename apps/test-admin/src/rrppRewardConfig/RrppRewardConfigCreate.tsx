import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  ReferenceInput,
  SelectInput,
  NumberInput,
  BooleanInput,
  ReferenceArrayInput,
  SelectArrayInput,
  DateTimeInput,
} from "react-admin";

import { EventTitle } from "../event/EventTitle";
import { RrppRewardTitle } from "../rrppReward/RrppRewardTitle";
import { RrppRewardEarnedTitle } from "../rrppRewardEarned/RrppRewardEarnedTitle";

export const RrppRewardConfigCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="Description" source="description" />
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <NumberInput step={1} label="Max Quantity" source="maxQuantity" />
        <NumberInput
          step={1}
          label="Min Sales Required"
          source="minSalesRequired"
        />
        <BooleanInput label="Requires Approval" source="requiresApproval" />
        <SelectInput
          source="rewardType"
          label="Reward Type"
          choices={[
            { label: "free_ticket", value: "free_ticket" },
            { label: "discount", value: "discount" },
            { label: "vip_access", value: "vip_access" },
            { label: "merchandise", value: "merchandise" },
            { label: "other", value: "other" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <NumberInput step={1} label="Reward Value" source="rewardValue" />
        <ReferenceArrayInput source="rewards" reference="RrppReward">
          <SelectArrayInput
            optionText={RrppRewardTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="rewardsEarned"
          reference="RrppRewardEarned"
        >
          <SelectArrayInput
            optionText={RrppRewardEarnedTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "active", value: "active" },
            { label: "inactive", value: "inactive" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <DateTimeInput label="Valid From" source="validFrom" />
        <DateTimeInput label="Valid Until" source="validUntil" />
      </SimpleForm>
    </Create>
  );
};
