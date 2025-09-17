import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  NumberInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { TicketTypeTitle } from "../ticketType/TicketTypeTitle";

export const TicketAvailabilityCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <NumberInput step={1} label="Available" source="available" />
        <NumberInput step={1} label="Reserved" source="reserved" />
        <NumberInput step={1} label="Sold" source="sold" />
        <ReferenceInput
          source="ticketType.id"
          reference="TicketType"
          label="Ticket Type"
        >
          <SelectInput optionText={TicketTypeTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
