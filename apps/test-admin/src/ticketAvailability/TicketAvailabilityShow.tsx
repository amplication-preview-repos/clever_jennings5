import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  TextField,
  ReferenceField,
  DateField,
} from "react-admin";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const TicketAvailabilityShow = (
  props: ShowProps
): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <TextField label="Available" source="available" />
        <TextField label="ID" source="id" />
        <TextField label="Reserved" source="reserved" />
        <TextField label="Sold" source="sold" />
        <ReferenceField
          label="Ticket Type"
          source="tickettype.id"
          reference="TicketType"
        >
          <TextField source={TICKETTYPE_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />
      </SimpleShowLayout>
    </Show>
  );
};
