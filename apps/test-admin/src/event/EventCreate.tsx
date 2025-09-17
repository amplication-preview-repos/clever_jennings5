import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceArrayInput,
  SelectArrayInput,
  ReferenceInput,
  SelectInput,
  TextInput,
  DateTimeInput,
  NumberInput,
} from "react-admin";

import { AddressTitle } from "../address/AddressTitle";
import { EventCancellationTitle } from "../eventCancellation/EventCancellationTitle";
import { EventCategoryTitle } from "../eventCategory/EventCategoryTitle";
import { EntryTitle } from "../entry/EntryTitle";
import { InvitationTitle } from "../invitation/InvitationTitle";
import { InvitationConfigTitle } from "../invitationConfig/InvitationConfigTitle";
import { PromoterTitle } from "../promoter/PromoterTitle";
import { PurchaseTitle } from "../purchase/PurchaseTitle";
import { RrppRewardConfigTitle } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { RrppRewardTitle } from "../rrppReward/RrppRewardTitle";
import { RrppRewardEarnedTitle } from "../rrppRewardEarned/RrppRewardEarnedTitle";
import { RrppEventTitle } from "../rrppEvent/RrppEventTitle";
import { TicketTypeTitle } from "../ticketType/TicketTypeTitle";

export const EventCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceArrayInput source="addresses" reference="Address">
          <SelectArrayInput
            optionText={AddressTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="cancellations"
          reference="EventCancellation"
        >
          <SelectArrayInput
            optionText={EventCancellationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput
          source="category.id"
          reference="EventCategory"
          label="Category"
        >
          <SelectInput optionText={EventCategoryTitle} />
        </ReferenceInput>
        <TextInput label="Description" source="description" />
        <DateTimeInput label="End Date" source="endDate" />
        <ReferenceArrayInput source="entries" reference="Entry">
          <SelectArrayInput
            optionText={EntryTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <SelectInput
          source="eventType"
          label="Event Type"
          choices={[
            { label: "single", value: "single" },
            { label: "recurring", value: "recurring" },
          ]}
          optionText="label"
          optionValue="value"
        />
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
        <TextInput label="Main Image Url" source="mainImageUrl" />
        <NumberInput
          step={1}
          label="Max Tickets Per Purchase"
          source="maxTicketsPerPurchase"
        />
        <TextInput label="Name" source="name" />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
        <DateTimeInput label="Publication Date" source="publicationDate" />
        <ReferenceArrayInput source="purchases" reference="Purchase">
          <SelectArrayInput
            optionText={PurchaseTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="rewardConfigs"
          reference="RrppRewardConfig"
        >
          <SelectArrayInput
            optionText={RrppRewardConfigTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="rewards" reference="RrppReward">
          <SelectArrayInput
            optionText={RrppRewardTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="rewardsEarned"
          reference="RrppRewardEarned"
        >
          <SelectArrayInput
            optionText={RrppRewardEarnedTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="rrppEvents" reference="RrppEvent">
          <SelectArrayInput
            optionText={RrppEventTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <DateTimeInput label="Sales End Date" source="salesEndDate" />
        <DateTimeInput label="Start Date" source="startDate" />
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { label: "draft", value: "draft" },
            { label: "active", value: "active" },
            { label: "cancelled", value: "cancelled" },
            { label: "completed", value: "completed" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <ReferenceArrayInput source="ticketTypes" reference="TicketType">
          <SelectArrayInput
            optionText={TicketTypeTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <SelectInput
          source="visibility"
          label="Visibility"
          choices={[
            { label: "public", value: "public" },
            { label: "private", value: "private" },
            { label: "scheduled", value: "scheduled" },
          ]}
          optionText="label"
          optionValue="value"
        />
      </SimpleForm>
    </Create>
  );
};
