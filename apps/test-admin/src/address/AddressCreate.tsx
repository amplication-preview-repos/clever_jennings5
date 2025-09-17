import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  SelectInput,
  TextInput,
  ReferenceInput,
  BooleanInput,
  NumberInput,
} from "react-admin";

import { CustomerTitle } from "../customer/CustomerTitle";
import { EventTitle } from "../event/EventTitle";
import { PromoterTitle } from "../promoter/PromoterTitle";

export const AddressCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <SelectInput
          source="addressType"
          label="Address Type"
          choices={[
            { label: "billing", value: "billing" },
            { label: "venue", value: "venue" },
            { label: "shipping", value: "shipping" },
            { label: "other", value: "other" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <TextInput label="Apartment Unit" source="apartmentUnit" />
        <TextInput label="City" source="city" />
        <TextInput label="Country" source="country" />
        <ReferenceInput
          source="customer.id"
          reference="Customer"
          label="Customer"
        >
          <SelectInput optionText={CustomerTitle} />
        </ReferenceInput>
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <TextInput label="Formatted Address" source="formattedAddress" />
        <BooleanInput label="Is Primary" source="isPrimary" />
        <BooleanInput label="Is Validated" source="isValidated" />
        <TextInput label="Label" source="label" />
        <NumberInput label="Latitude" source="latitude" />
        <NumberInput label="Longitude" source="longitude" />
        <TextInput label="Postal Code" source="postalCode" />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
        <TextInput label="State Province" source="stateProvince" />
        <TextInput label="Street Address" source="streetAddress" />
        <TextInput label="Street Number" source="streetNumber" />
      </SimpleForm>
    </Create>
  );
};
