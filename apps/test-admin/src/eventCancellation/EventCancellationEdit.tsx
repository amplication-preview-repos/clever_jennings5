import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  ReferenceInput,
  SelectInput,
  NumberInput,
} from "react-admin";
import { EventTitle } from "../event/EventTitle";

export const EventCancellationEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <NumberInput label="Refund Percentage" source="refundPercentage" />
        <SelectInput
          source="refundType"
          label="Refund Type"
          choices={[
            { label: "full", value: "full" },
            { label: "partial", value: "partial" },
            { label: "none", value: "none" },
          ]}
          optionText="label"
          optionValue="value"
        />
      </SimpleForm>
    </Edit>
  );
};
