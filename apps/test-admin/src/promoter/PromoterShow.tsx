import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  TextField,
  ReferenceField,
  DateField,
  ReferenceManyField,
  Datagrid,
  BooleanField,
} from "react-admin";

import { CUSTOMER_TITLE_FIELD } from "../customer/CustomerTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { PROMOTER_TITLE_FIELD } from "./PromoterTitle";
import { EVENTCATEGORY_TITLE_FIELD } from "../eventCategory/EventCategoryTitle";
import { PURCHASECANCELLATION_TITLE_FIELD } from "../purchaseCancellation/PurchaseCancellationTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";
import { PROMOTERCONFIG_TITLE_FIELD } from "../promoterConfig/PromoterConfigTitle";

export const PromoterShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <TextField label="Website" source="website" />
        <ReferenceManyField
          reference="Address"
          target="promoterId"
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
          reference="Event"
          target="promoterId"
          label="Events"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Category"
              source="eventcategory.id"
              reference="EventCategory"
            >
              <TextField source={EVENTCATEGORY_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="createdAt" label="Created At" />
            <TextField label="Description" source="description" />
            <TextField label="End Date" source="endDate" />
            <TextField label="Event Type" source="eventType" />
            <TextField label="ID" source="id" />
            <TextField label="Main Image Url" source="mainImageUrl" />
            <TextField
              label="Max Tickets Per Purchase"
              source="maxTicketsPerPurchase"
            />
            <TextField label="Name" source="name" />
            <ReferenceField
              label="Promoter"
              source="promoter.id"
              reference="Promoter"
            >
              <TextField source={PROMOTER_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Publication Date" source="publicationDate" />
            <TextField label="Sales End Date" source="salesEndDate" />
            <TextField label="Start Date" source="startDate" />
            <TextField label="Status" source="status" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="Visibility" source="visibility" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="PaymentMethod"
          target="promoterId"
          label="PaymentMethods"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="Gateway Config" source="gatewayConfig" />
            <TextField label="Gateway Type" source="gatewayType" />
            <TextField label="ID" source="id" />
            <BooleanField label="Is Active" source="isActive" />
            <BooleanField label="Is Default" source="isDefault" />
            <ReferenceField
              label="Promoter"
              source="promoter.id"
              reference="Promoter"
            >
              <TextField source={PROMOTER_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Purchase"
          target="promoterId"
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
        <ReferenceManyField
          reference="RrppCommission"
          target="promoterId"
          label="RrppCommissions"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="Commission Type" source="commissionType" />
            <TextField label="Commission Value" source="commissionValue" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="Promoter"
              source="promoter.id"
              reference="Promoter"
            >
              <TextField source={PROMOTER_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Ticket Type"
              source="tickettype.id"
              reference="TicketType"
            >
              <TextField source={TICKETTYPE_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppPromoter"
          target="promoterId"
          label="RrppPromoters"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="assignedAt" label="Assigned At" />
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
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppSupervisorCommission"
          target="promoterId"
          label="RrppSupervisorCommissions"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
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
            <ReferenceField
              label="Subordinate"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Supervisor"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Ticket Type"
              source="tickettype.id"
              reference="TicketType"
            >
              <TextField source={TICKETTYPE_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="UserAccount"
          target="promoterId"
          label="UserAccounts"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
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
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
