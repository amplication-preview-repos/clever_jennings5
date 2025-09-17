import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceArrayInput,
  SelectArrayInput,
  TextInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";

import { AddressTitle } from "../address/AddressTitle";
import { PromoterConfigTitle } from "../promoterConfig/PromoterConfigTitle";
import { EventTitle } from "../event/EventTitle";
import { PaymentMethodTitle } from "../paymentMethod/PaymentMethodTitle";
import { PurchaseTitle } from "../purchase/PurchaseTitle";
import { RrppCommissionTitle } from "../rrppCommission/RrppCommissionTitle";
import { RrppPromoterTitle } from "../rrppPromoter/RrppPromoterTitle";
import { RrppSupervisorCommissionTitle } from "../rrppSupervisorCommission/RrppSupervisorCommissionTitle";
import { UserAccountTitle } from "../userAccount/UserAccountTitle";

export const PromoterCreate = (props: CreateProps): React.ReactElement => {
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
        <TextInput label="Cif Nif" source="cifNif" />
        <ReferenceInput
          source="configField.id"
          reference="PromoterConfig"
          label="Config Field"
        >
          <SelectInput optionText={PromoterConfigTitle} />
        </ReferenceInput>
        <TextInput label="Email" source="email" />
        <ReferenceArrayInput source="events" reference="Event">
          <SelectArrayInput
            optionText={EventTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="Legal Name" source="legalName" />
        <TextInput label="Logo Url" source="logoUrl" />
        <TextInput label="Name" source="name" />
        <ReferenceArrayInput source="paymentMethods" reference="PaymentMethod">
          <SelectArrayInput
            optionText={PaymentMethodTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="Phone" source="phone" />
        <ReferenceArrayInput source="purchase" reference="Purchase">
          <SelectArrayInput
            optionText={PurchaseTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="rrppCommission" reference="RrppCommission">
          <SelectArrayInput
            optionText={RrppCommissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="rrppPromoters" reference="RrppPromoter">
          <SelectArrayInput
            optionText={RrppPromoterTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="rrppSupervisorCommission"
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
            { label: "suspended", value: "suspended" },
          ]}
          optionText="label"
          optionValue="value"
        />
        <TextInput label="Subdomain" source="subdomain" />
        <ReferenceArrayInput source="userAccounts" reference="UserAccount">
          <SelectArrayInput
            optionText={UserAccountTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="Website" source="website" />
      </SimpleForm>
    </Create>
  );
};
