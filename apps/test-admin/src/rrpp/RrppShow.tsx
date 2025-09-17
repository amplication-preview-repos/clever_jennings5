import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  TextField,
  DateField,
  BooleanField,
  ReferenceField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";
import { RRPP_TITLE_FIELD } from "./RrppTitle";
import { TICKETTYPE_TITLE_FIELD } from "../ticketType/TicketTypeTitle";
import { PURCHASECANCELLATION_TITLE_FIELD } from "../purchaseCancellation/PurchaseCancellationTitle";
import { CUSTOMER_TITLE_FIELD } from "../customer/CustomerTitle";
import { EVENT_TITLE_FIELD } from "../event/EventTitle";
import { RRPPREWARDCONFIG_TITLE_FIELD } from "../rrppRewardConfig/RrppRewardConfigTitle";
import { USERACCOUNT_TITLE_FIELD } from "../userAccount/UserAccountTitle";

export const RrppShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <TextField label="Code" source="code" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="Email" source="email" />
        <TextField label="First Name" source="firstName" />
        <TextField label="ID" source="id" />
        <BooleanField label="Is Supervisor" source="isSupervisor" />
        <TextField label="Last Name" source="lastName" />
        <TextField label="Phone" source="phone" />
        <TextField label="Qr Code" source="qrCode" />
        <ReferenceField label="Supervisor" source="rrpp.id" reference="Rrpp">
          <TextField source={RRPP_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceField
          label="User Account"
          source="useraccount.id"
          reference="UserAccount"
        >
          <TextField source={USERACCOUNT_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceManyField
          reference="RrppCommission"
          target="rrppId"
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
          reference="RrppLiquidation"
          target="rrppId"
          label="RrppLiquidations"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <TextField label="Liquidation Type" source="liquidationType" />
            <TextField label="Net Amount To Pay" source="netAmountToPay" />
            <TextField label="Period End" source="periodEnd" />
            <TextField label="Period Start" source="periodStart" />
            <TextField label="Processed At" source="processedAt" />
            <TextField label="Reference" source="reference" />
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Supervisor"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <TextField
              label="Total Commission Amount"
              source="totalCommissionAmount"
            />
            <TextField label="Total Sales Amount" source="totalSalesAmount" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Purchase"
          target="rrppId"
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
          reference="RrppReward"
          target="rrppId"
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
          target="rrppId"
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
          target="rrppId"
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
          reference="RrppPromoter"
          target="rrppId"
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
          target="subordinateId"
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
          reference="Rrpp"
          target="supervisorId"
          label="Rrpps"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="Code" source="code" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="Email" source="email" />
            <TextField label="First Name" source="firstName" />
            <TextField label="ID" source="id" />
            <BooleanField label="Is Supervisor" source="isSupervisor" />
            <TextField label="Last Name" source="lastName" />
            <TextField label="Phone" source="phone" />
            <TextField label="Qr Code" source="qrCode" />
            <ReferenceField
              label="Supervisor"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
            <ReferenceField
              label="User Account"
              source="useraccount.id"
              reference="UserAccount"
            >
              <TextField source={USERACCOUNT_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppLiquidation"
          target="supervisorId"
          label="RrppLiquidations"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <TextField label="Liquidation Type" source="liquidationType" />
            <TextField label="Net Amount To Pay" source="netAmountToPay" />
            <TextField label="Period End" source="periodEnd" />
            <TextField label="Period Start" source="periodStart" />
            <TextField label="Processed At" source="processedAt" />
            <TextField label="Reference" source="reference" />
            <ReferenceField label="Rrpp" source="rrpp.id" reference="Rrpp">
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Supervisor"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <TextField
              label="Total Commission Amount"
              source="totalCommissionAmount"
            />
            <TextField label="Total Sales Amount" source="totalSalesAmount" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RrppSupervisorCommission"
          target="supervisorId"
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
          reference="RrppSupervisorLiquidation"
          target="supervisorId"
          label="RrppSupervisorLiquidations"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <TextField label="Net Amount To Pay" source="netAmountToPay" />
            <TextField label="Period End" source="periodEnd" />
            <TextField label="Period Start" source="periodStart" />
            <TextField label="Processed At" source="processedAt" />
            <TextField label="Reference" source="reference" />
            <TextField label="Status" source="status" />
            <ReferenceField
              label="Supervisor"
              source="rrpp.id"
              reference="Rrpp"
            >
              <TextField source={RRPP_TITLE_FIELD} />
            </ReferenceField>
            <TextField
              label="Total Subordinate Sales"
              source="totalSubordinateSales"
            />
            <TextField
              label="Total Supervisor Commission"
              source="totalSupervisorCommission"
            />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
