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
} from "react-admin";

import { ENTRY_TITLE_FIELD } from "../entry/EntryTitle";
import { PURCHASE_TITLE_FIELD } from "./PurchaseTitle";
import { PURCHASECANCELLATION_TITLE_FIELD } from "../purchaseCancellation/PurchaseCancellationTitle";
import { CUSTOMER_TITLE_FIELD } from "../customer/CustomerTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";
import { RRPP_TITLE_FIELD } from "../rrpp/RrppTitle";

export const PurchaseShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <ReferenceManyField
          reference="TicketEntry"
          target="purchaseId"
          label="TicketEntries"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField label="Entry" source="entry.id" reference="Entry">
              <TextField source={ENTRY_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="Price Paid" source="pricePaid" />
            <ReferenceField
              label="Purchase"
              source="purchase.id"
              reference="Purchase"
            >
              <TextField source={PURCHASE_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
