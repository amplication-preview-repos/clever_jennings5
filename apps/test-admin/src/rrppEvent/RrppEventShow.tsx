import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  BooleanField,
  DateField,
  ReferenceField,
  TextField,
} from "react-admin";

import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppEventShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <BooleanField
          label="Can Generate Referrals Override"
          source="canGenerateReferralsOverride"
        />
        <BooleanField
          label="Can Sell Physical Override"
          source="canSellPhysicalOverride"
        />
        <DateField source="createdAt" label="Created At" />
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Status" source="status" />
      </SimpleShowLayout>
    </Show>
  );
};
