import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceManyField,
  Datagrid,
  ReferenceField,
  BooleanField,
} from "react-admin";

import { CUSTOMER_TITLE_FIELD } from "./CustomerTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";
import { PURCHASECANCELLATION_TITLE_FIELD } from "../purchaseCancellation/PurchaseCancellationTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const CustomerShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="Date Of Birth" source="dateOfBirth" />
        <TextField label="Dni Nif" source="dniNif" />
        <TextField label="Email" source="email" />
        <TextField label="First Name" source="firstName" />
        <TextField label="ID" source="id" />
        <TextField label="Last Name" source="lastName" />
        <TextField label="Phone" source="phone" />
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceManyField
          reference="Address"
          target="customerId"
          label="Addresses"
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
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Purchase"
          target="customerId"
          label="Purchases"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Cancellation"
              source="purchasecancellation.id"
              reference="PurchaseCancellation"
            >
              <TextField source={PURCHASECANCELLATION_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Commission Amount" source="commissionAmount" />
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
            <TextField label="ID" source="id" />
            <TextField label="Liquidation Status" source="liquidationStatus" />
            <TextField label="Payment Method" source="paymentMethod" />
            <TextField label="Payment Status" source="paymentStatus" />
            <ReferenceField
              label="Promoter"
              source="promoter.id"
              reference="Promoter"
            >
              <TextField source={PROMOTER_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Purchase Type" source="purchaseType" />
            <TextField label="Reference" source="reference" />
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Total Amount" source="totalAmount" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
