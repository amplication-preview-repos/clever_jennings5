import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  ReferenceField,
  TextField,
  DateField,
  ReferenceManyField,
  Datagrid,
  BooleanField,
} from "react-admin";

import { CUSTOMER_TITLE_FIELD } from "../customer/CustomerTitle";
import { EVENT_TITLE_FIELD } from "./EventTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";
import { INVITATIONENTRY_TITLE_FIELD } from "../invitationEntry/InvitationEntryTitle";
import { TICKETENTRY_TITLE_FIELD } from "../ticketEntry/TicketEntryTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";
import { PURCHASECANCELLATION_TITLE_FIELD } from "../purchaseCancellation/PurchaseCancellationTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";
import { RRPPREWARDCONFIG_TITLE_FIELD } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { TICKETAVAILABILITY_TITLE_FIELD } from "../ticketAvailability/TicketAvailabilityTitle";
import { EVENTCATEGORY_TITLE_FIELD } from "../eventCategory/EventCategoryTitle";

export const EventShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <ReferenceManyField
          reference="Address"
          target="eventId"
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
          reference="EventCancellation"
          target="eventId"
          label="EventCancellations"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Refund Percentage" source="refundPercentage" />
            <TextField label="Refund Type" source="refundType" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField reference="Entry" target="eventId" label="Entries">
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="Attendee Dni" source="attendeeDni" />
            <TextField label="Attendee Email" source="attendeeEmail" />
            <TextField label="Attendee First Name" source="attendeeFirstName" />
            <TextField label="Attendee Last Name" source="attendeeLastName" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="Entry Code" source="entryCode" />
            <TextField label="Entry Type" source="entryType" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <ReferenceField
              label="Invitation Entry"
              source="invitationentry.id"
              reference="InvitationEntry"
            >
              <TextField source={INVITATIONENTRY_TITLE_FIELD} />
            </ReferenceField>
            <BooleanField label="Is Validated" source="isValidated" />
            <TextField label="Qr Code" source="qrCode" />
            <TextField label="Status" source="status" />
            <ReferenceField
              label="Ticket Entry"
              source="ticketentry.id"
              reference="TicketEntry"
            >
              <TextField source={TICKETENTRY_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Ticket Type"
              source="tickettype.id"
              reference="TicketType"
            >
              <TextField source={TICKETTYPE_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="Validated At" source="validatedAt" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Invitation"
          target="eventId"
          label="Invitations"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="Attendee Name" source="attendeeName" />
            <TextField label="Code" source="code" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="Email" source="email" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Redeemed At" source="redeemedAt" />
            <TextField label="Sent At" source="sentAt" />
            <TextField label="Status" source="status" />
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
          reference="InvitationConfig"
          target="eventId"
          label="InvitationConfigs"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="Description" source="description" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Max Invitations" source="maxInvitations" />
            <TextField label="Name" source="name" />
            <BooleanField label="Requires Approval" source="requiresApproval" />
            <TextField label="Status" source="status" />
            <ReferenceField
              label="Ticket Type"
              source="tickettype.id"
              reference="TicketType"
            >
              <TextField source={TICKETTYPE_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Valid From" source="validFrom" />
            <TextField label="Valid Until" source="validUntil" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Purchase"
          target="eventId"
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
          reference="RrppRewardConfig"
          target="eventId"
          label="RrppRewardConfigs"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="Description" source="description" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Max Quantity" source="maxQuantity" />
            <TextField label="Min Sales Required" source="minSalesRequired" />
            <BooleanField label="Requires Approval" source="requiresApproval" />
            <TextField label="Reward Type" source="rewardType" />
            <TextField label="Reward Value" source="rewardValue" />
            <TextField label="Status" source="status" />
            <TextField label="Valid From" source="validFrom" />
            <TextField label="Valid Until" source="validUntil" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppReward"
          target="eventId"
          label="RrppRewards"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Config Field"
              source="rrpprewardconfig.id"
              reference="RrppRewardConfig"
            >
              <TextField source={RRPPREWARDCONFIG_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="createdAt" label="Created At" />
            <DateField source="earnedAt" label="Earned At" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Quantity" source="quantity" />
            <TextField label="Redeemed Quantity" source="redeemedQuantity" />
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Status" source="status" />
            <TextField label="Validated At" source="validatedAt" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppRewardEarned"
          target="eventId"
          label="RrppRewardEarneds"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <DateField source="earnedAt" label="Earned At" />
            <TextField label="Earned Quantity" source="earnedQuantity" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Redeemed Quantity" source="redeemedQuantity" />
            <ReferenceField
              label="Reward Config"
              source="rrpprewardconfig.id"
              reference="RrppRewardConfig"
            >
              <TextField source={RRPPREWARDCONFIG_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Status" source="status" />
            <TextField label="Validated At" source="validatedAt" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppEvent"
          target="eventId"
          label="RrppEvents"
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
            <TextField label="Status" source="status" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="TicketType"
          target="eventId"
          label="TicketTypes"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Availability"
              source="ticketavailability.id"
              reference="TicketAvailability"
            >
              <TextField source={TICKETAVAILABILITY_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="Base Price" source="basePrice" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="Description" source="description" />
            <ReferenceField label="Event" source="event.id" reference="Event">
              <TextField source={EVENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <BooleanField label="Is Nominative" source="isNominative" />
            <TextField label="Max Purchase Date" source="maxPurchaseDate" />
            <TextField label="Name" source="name" />
            <TextField label="Status" source="status" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
