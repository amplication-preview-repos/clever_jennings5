import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  SelectInput,
  BooleanInput,
  ReferenceInput,
} from "react-admin";
import { PromoterTitle } from "../promoter/PromoterTitle";

export const PaymentMethodCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <div />
        <SelectInput
          source="gatewayType"
          label="Gateway Type"
          choices={[
            { label: "stripe", value: "stripe" },
            { label: "square", value: "square" },
            { label: "redsys", value: "redsys" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <BooleanInput label="Is Active" source="isActive" />
        <BooleanInput label="Is Default" source="isDefault" />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
