import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  TextField,
  DateField,
  BooleanField,
  ReferenceField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { RRPP_TITLE_FIELD } from "./RrppTitle";
import { USERACCOUNT_TITLE_FIELD } from "../userAccount/UserAccountTitle";

export const RrppList = (props: ListProps): React.ReactElement => {
  return (
    <List {...props} title={"Rrpps"} perPage={50} pagination={<Pagination />}>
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
        <ReferenceField label="Supervisor" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceField
          label="User Account"
          source="useraccount.id"
          reference="UserAccount"
        >
          <TextField source={USERACCOUNT_TITLE_FIELD} />
        </ReferenceField>{" "}
      </Datagrid>
    </List>
  );
};
