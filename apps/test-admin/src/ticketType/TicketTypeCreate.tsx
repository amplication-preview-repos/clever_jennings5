import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  NumberInput,
  TextInput,
  ReferenceArrayInput,
  SelectArrayInput,
  BooleanInput,
  DateTimeInput,
} from "react-admin";

import { TicketAvailabilityTitle } from "../ticketAvailability/TicketAvailabilityTitle";
import { EntryTitle } from "../entry/EntryTitle";
import { EventTitle } from "../event/EventTitle";
import { InvitationTitle } from "../invitation/InvitationTitle";
import { InvitationConfigTitle } from "../invitationConfig/InvitationConfigTitle";
import { PriceTierTitle } from "../priceTier/PriceTierTitle";
import { RrppCommissionTitle } from "../rrppCommission/RrppCommissionTitle";
import { RrppSupervisorCommissionTitle } from "../rrppSupervisorCommission/RrppSupervisorCommissionTitle";

export const TicketTypeCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput
          source="availability.id"
          reference="TicketAvailability"
          label="Availability"
        >
          <SelectInput optionText={TicketAvailabilityTitle} />
        </ReferenceInput>
        <NumberInput label="Base Price" source="basePrice" />
        <TextInput label="Description" source="description" />
        <ReferenceArrayInput source="entries" reference="Entry">
          <SelectArrayInput
            optionText={EntryTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput source="event.id" reference="Event" label="Event">
          <SelectInput optionText={EventTitle} />
        </ReferenceInput>
        <ReferenceArrayInput source="invitation" reference="Invitation">
          <SelectArrayInput
            optionText={InvitationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="invitationConfigs"
          reference="InvitationConfig"
        >
          <SelectArrayInput
            optionText={InvitationConfigTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <BooleanInput label="Is Nominative" source="isNominative" />
        <DateTimeInput label="Max Purchase Date" source="maxPurchaseDate" />
        <TextInput label="Name" source="name" />
        <ReferenceArrayInput source="priceTiers" reference="PriceTier">
          <SelectArrayInput
            optionText={PriceTierTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="rrppCommissions"
          reference="RrppCommission"
        >
          <SelectArrayInput
            optionText={RrppCommissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="rrppSupervisorCommissions"
          reference="RrppSupervisorCommission"
        >
          <SelectArrayInput
            optionText={RrppSupervisorCommissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "active", value: "active" },
            { label: "inactive", value: "inactive" },
            { label: "sold_out", value: "sold_out" },
          ]}
          optionText="label"
          optionValue="value"
        />
      </SimpleForm>
    </Create>
  );
};
