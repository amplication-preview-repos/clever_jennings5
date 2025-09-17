import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  ReferenceArrayInput,
  SelectArrayInput,
  BooleanInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";

import { RrppCommissionTitle } from "../rrppCommission/RrppCommissionTitle";
import { RrppLiquidationTitle } from "../rrppLiquidation/RrppLiquidationTitle";
import { PurchaseTitle } from "../purchase/PurchaseTitle";
import { RrppRewardTitle } from "../rrppReward/RrppRewardTitle";
import { RrppRewardEarnedTitle } from "../rrppRewardEarned/RrppRewardEarnedTitle";
import { RrppEventTitle } from "../rrppEvent/RrppEventTitle";
import { RrppPromoterTitle } from "../rrppPromoter/RrppPromoterTitle";
import { RrppSupervisorCommissionTitle } from "../rrppSupervisorCommission/RrppSupervisorCommissionTitle";
import { RrppTitle } from "./RrppTitle";
import { RrppSupervisorLiquidationTitle } from "../rrppSupervisorLiquidation/RrppSupervisorLiquidationTitle";
import { UserAccountTitle } from "../userAccount/UserAccountTitle";

export const RrppCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="Code" source="code" />
        <ReferenceArrayInput source="commissions" reference="RrppCommission">
          <SelectArrayInput
            optionText={RrppCommissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="Email" source="email" />
        <TextInput label="First Name" source="firstName" />
        <BooleanInput label="Is Supervisor" source="isSupervisor" />
        <TextInput label="Last Name" source="lastName" />
        <ReferenceArrayInput source="liquidations" reference="RrppLiquidation">
          <SelectArrayInput
            optionText={RrppLiquidationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="Phone" source="phone" />
        <ReferenceArrayInput source="purchases" reference="Purchase">
          <SelectArrayInput
            optionText={PurchaseTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="Qr Code" source="qrCode" />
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
        <ReferenceArrayInput source="rrppPromoters" reference="RrppPromoter">
          <SelectArrayInput
            optionText={RrppPromoterTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="subordinateCommissions"
          reference="RrppSupervisorCommission"
        >
          <SelectArrayInput
            optionText={RrppSupervisorCommissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="subordinates" reference="Rrpp">
          <SelectArrayInput
            optionText={RrppTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="supervisionLiquidations"
          reference="RrppLiquidation"
        >
          <SelectArrayInput
            optionText={RrppLiquidationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput
          source="supervisor.id"
          reference="Rrpp"
          label="Supervisor"
        >
          <SelectInput optionText={RrppTitle} />
        </ReferenceInput>
        <ReferenceArrayInput
          source="supervisorCommissions"
          reference="RrppSupervisorCommission"
        >
          <SelectArrayInput
            optionText={RrppSupervisorCommissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="supervisorLiquidations"
          reference="RrppSupervisorLiquidation"
        >
          <SelectArrayInput
            optionText={RrppSupervisorLiquidationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput
          source="userAccount.id"
          reference="UserAccount"
          label="User Account"
        >
          <SelectInput optionText={UserAccountTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
