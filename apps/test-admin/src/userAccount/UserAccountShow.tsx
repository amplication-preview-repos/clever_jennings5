import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
  ReferenceManyField,
  Datagrid,
  BooleanField,
} from "react-admin";

import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";
import { USERACCOUNT_TITLE_FIELD } from "./UserAccountTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";

export const UserAccountShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="Email" source="email" />
        <TextField label="First Name" source="firstName" />
        <TextField label="ID" source="id" />
        <TextField label="Keycloak Id" source="keycloakId" />
        <TextField label="Last Name" source="lastName" />
        <ReferenceField
          label="Promoter"
          source="promoter.id"
          reference="Promoter"
        >
          <TextField source={PROMOTER_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Status" source="status" />
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceManyField reference="Rrpp" target="userId" label="Rrpps">
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="Code" source="code" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="Email" source="email" />
            <TextField label="First Name" source="firstName" />
            <TextField label="ID" source="id" />
            <BooleanField label="Is Supervisor" source="isSupervisor" />
            <TextField label="Last Name" source="lastName" />
            <TextField label="Phone" source="phone" />
            <TextField label="Qr Code" source="qrCode" />
            <ReferenceField
              label="Supervisor"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
            <ReferenceField
              label="User Account"
              source="useraccount.id"
              reference="UserAccount"
            >
              <TextField source={USERACCOUNT_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
