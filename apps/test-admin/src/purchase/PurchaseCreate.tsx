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
} from "react-admin";

import { PurchaseCancellationTitle } from "../purchaseCancellation/PurchaseCancellationTitle";
import { CustomerTitle } from "../customer/CustomerTitle";
import { EventTitle } from "../event/EventTitle";
import { PromoterTitle } from "../promoter/PromoterTitle";
import { RrppTitle } from "../rrpp/RrppTitle";
import { TicketEntryTitle } from "../ticketEntry/TicketEntryTitle";

export const PurchaseCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput
          source="cancellation.id"
          reference="PurchaseCancellation"
          label="Cancellation"
        >
          <SelectInput optionText={PurchaseCancellationTitle} />
        </ReferenceInput>
        <NumberInput label="Commission Amount" source="commissionAmount" />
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
        <SelectInput
          source="liquidationStatus"
          label="Liquidation Status"
          choices={[
            { label: "pending", value: "pending" },
            { label: "liquidated", value: "liquidated" },
            { label: "cancelled", value: "cancelled" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <SelectInput
          source="paymentMethod"
          label="Payment Method"
          choices={[
            { label: "card", value: "card" },
            { label: "transfer", value: "transfer" },
            { label: "cash", value: "cash" },
            { label: "other", value: "other" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <SelectInput
          source="paymentStatus"
          label="Payment Status"
          choices={[
            { label: "pending", value: "pending" },
            { label: "completed", value: "completed" },
            { label: "failed", value: "failed" },
            { label: "refunded", value: "refunded" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <ReferenceInput
          source="promoter.id"
          reference="Promoter"
          label="Promoter"
        >
          <SelectInput optionText={PromoterTitle} />
        </ReferenceInput>
        <SelectInput
          source="purchaseType"
          label="Purchase Type"
          choices={[
            { label: "online", value: "online" },
            { label: "physical", value: "physical" },
            { label: "invitation", value: "invitation" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <TextInput label="Reference" source="reference" />
        <ReferenceInput source="rrpp.id" reference="Rrpp" label="Rrpp">
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <ReferenceArrayInput source="ticketEntries" reference="TicketEntry">
          <SelectArrayInput
            optionText={TicketEntryTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <NumberInput label="Total Amount" source="totalAmount" />
      </SimpleForm>
    </Create>
  );
};
