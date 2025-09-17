import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  BooleanInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { PromoterTitle } from "../promoter/PromoterTitle";
import { RrppTitle } from "../rrpp/RrppTitle";

export const RrppPromoterEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <BooleanInput label="Is Active" source="isActive" />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
        <ReferenceInput source="rrpp.id" reference="Rrpp" label="Rrpp">
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Edit>
  );
};
