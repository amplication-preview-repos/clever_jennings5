import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  ReferenceField,
  TextField,
  DateField,
  BooleanField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { INVITATIONENTRY_TITLE_FIELD } from "../invitationEntry/InvitationEntryTitle";
import { TICKETENTRY_TITLE_FIELD } from "../ticketEntry/TicketEntryTitle";
import { TICKETTYPE_TITLE_FIELD } from "./TicketTypeTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";
import { TICKETAVAILABILITY_TITLE_FIELD } from "../ticketAvailability/TicketAvailabilityTitle";

export const TicketTypeShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <ReferenceManyField
          reference="Entry"
          target="ticketTypeId"
          label="Entries"
        >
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
          target="ticketTypeId"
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
          target="ticketTypeId"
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
          reference="PriceTier"
          target="ticketTypeId"
          label="PriceTiers"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="End Date" source="endDate" />
            <TextField label="ID" source="id" />
            <TextField label="Name" source="name" />
            <TextField label="Price" source="price" />
            <TextField label="Quantity From" source="quantityFrom" />
            <TextField label="Quantity To" source="quantityTo" />
            <TextField label="Start Date" source="startDate" />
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
          reference="RrppCommission"
          target="ticketTypeId"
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
          reference="RrppSupervisorCommission"
          target="ticketTypeId"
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
      </SimpleShowLayout>
    </Show>
  );
};
