import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  BooleanField,
  DateField,
  ReferenceField,
  TextField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const RrppEventList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"RrppEvents"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <TextField label="Status" source="status" />{" "}
      </Datagrid>
    </List>
  );
};
