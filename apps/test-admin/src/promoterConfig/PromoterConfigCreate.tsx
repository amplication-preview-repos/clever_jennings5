import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  SelectInput,
  ReferenceInput,
} from "react-admin";
import { PromoterTitle } from "../promoter/PromoterTitle";

export const PromoterConfigCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="Default Currency" source="defaultCurrency" />
        <SelectInput
          source="defaultPaymentGateway"
          label="Default Payment Gateway"
          choices={[
            { label: "stripe", value: "stripe" },
            { label: "square", value: "square" },
            { label: "redsys", value: "redsys" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <TextInput
          label="General Terms Conditions"
          source="generalTermsConditions"
        />
        <div />
        <TextInput label="Privacy Policy" source="privacyPolicy" />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
        <div />
      </SimpleForm>
    </Create>
  );
};
