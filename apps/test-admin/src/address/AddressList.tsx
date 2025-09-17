import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  TextField,
  DateField,
  ReferenceField,
  BooleanField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { CUSTOMER_TITLE_FIELD } from "../customer/CustomerTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";

export const AddressList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"Addresses"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField label="Address Type" source="addressType" />
        <TextField label="Apartment Unit" source="apartmentUnit" />
        <TextField label="City" source="city" />
        <TextField label="Country" source="country" />
        <DateField source="createdAt" label="Created At" />
        <ReferenceField
          label="Customer"
          source="customer.id"
          reference="Customer"
        >
          <TextField source={CUSTOMER_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField label="Event" source="event.id" reference="Event">
          <TextField source={EVENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Formatted Address" source="formattedAddress" />
        <TextField label="ID" source="id" />
        <BooleanField label="Is Primary" source="isPrimary" />
        <BooleanField label="Is Validated" source="isValidated" />
        <TextField label="Label" source="label" />
        <TextField label="Latitude" source="latitude" />
        <TextField label="Longitude" source="longitude" />
        <TextField label="Postal Code" source="postalCode" />
        <ReferenceField
          label="Promoter"
          source="promoter.id"
          reference="Promoter"
        >
          <TextField source={PROMOTER_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="State Province" source="stateProvince" />
        <TextField label="Street Address" source="streetAddress" />
        <TextField label="Street Number" source="streetNumber" />
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
