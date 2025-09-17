import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  SelectInput,
  BooleanInput,
  ReferenceInput,
} from "react-admin";
import { PromoterTitle } from "../promoter/PromoterTitle";

export const PaymentMethodEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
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
    </Edit>
  );
};
