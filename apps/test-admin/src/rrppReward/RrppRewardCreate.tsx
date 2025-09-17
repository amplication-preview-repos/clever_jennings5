import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  NumberInput,
  DateTimeInput,
} from "react-admin";

import { RrppRewardConfigTitle } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { EventTitle } from "../event/EventTitle";
import { RrppTitle } from "../rrpp/RrppTitle";

export const RrppRewardCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput
          source="configField.id"
          reference="RrppRewardConfig"
          label="Config Field"
        >
          <SelectInput optionText={RrppRewardConfigTitle} />
        </ReferenceInput>
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <NumberInput step={1} label="Quantity" source="quantity" />
        <NumberInput
          step={1}
          label="Redeemed Quantity"
          source="redeemedQuantity"
        />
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
