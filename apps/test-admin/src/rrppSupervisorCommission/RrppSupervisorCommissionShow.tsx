import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  TextField,
  DateField,
  BooleanField,
  ReferenceField,
} from "react-admin";

import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";

export const RrppSupervisorCommissionShow = (
  props: ShowProps
): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <TextField label="Commission Type" source="commissionType" />
        <TextField label="Commission Value" source="commissionValue" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <BooleanField label="Is Active" source="isActive" />
        <ReferenceField
          label="Promoter"
          source="promoter.id"
          reference="Promoter"
        >
          <TextField source={PROMOTER_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField label="Subordinate" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField label="Supervisor" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField
          label="Ticket Type"
          source="tickettype.id"
          reference="TicketType"
        >
          <TextField source={TICKETTYPE_TITLE_FIELD} />
        </ReferenceField>
      </SimpleShowLayout>
    </Show>
  );
};
