import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  SelectInput,
  NumberInput,
  BooleanInput,
  ReferenceInput,
} from "react-admin";

import { PromoterTitle } from "../promoter/PromoterTitle";
import { RrppTitle } from "../rrpp/RrppTitle";
import { TicketTypeTitle } from "../ticketType/TicketTypeTitle";

export const RrppSupervisorCommissionEdit = (
  props: EditProps
): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <SelectInput
          source="commissionType"
          label="Commission Type"
          choices={[
            { label: "fixed", value: "fixed" },
            { label: "percentage", value: "percentage" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <NumberInput label="Commission Value" source="commissionValue" />
        <BooleanInput label="Is Active" source="isActive" />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="subordinate.id"
          reference="Rrpp"
          label="Subordinate"
        >
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="supervisor.id"
          reference="Rrpp"
          label="Supervisor"
        >
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="ticketType.id"
          reference="TicketType"
          label="Ticket Type"
        >
          <SelectInput optionText={TicketTypeTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Edit>
  );
};
