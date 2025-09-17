import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  SelectInput,
  ReferenceInput,
} from "react-admin";
import { PromoterTitle } from "../promoter/PromoterTitle";

export const PromoterConfigEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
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
    </Edit>
  );
};
