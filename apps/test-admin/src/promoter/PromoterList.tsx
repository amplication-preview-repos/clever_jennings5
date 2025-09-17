import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  TextField,
  ReferenceField,
  DateField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { PROMOTERCONFIG_TITLE_FIELD } from "../promoterConfig/PromoterConfigTitle";

export const PromoterList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"Promoters"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField label="Cif Nif" source="cifNif" />
        <ReferenceField
          label="Config Field"
          source="promoterconfig.id"
          reference="PromoterConfig"
        >
          <TextField source={PROMOTERCONFIG_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="createdAt" label="Created At" />
        <TextField label="Email" source="email" />
        <TextField label="ID" source="id" />
        <TextField label="Legal Name" source="legalName" />
        <TextField label="Logo Url" source="logoUrl" />
        <TextField label="Name" source="name" />
        <TextField label="Phone" source="phone" />
        <TextField label="Status" source="status" />
        <TextField label="Subdomain" source="subdomain" />
        <DateField source="updatedAt" label="Updated At" />
        <TextField label="Website" source="website" />{" "}
      </Datagrid>
    </List>
  );
};
