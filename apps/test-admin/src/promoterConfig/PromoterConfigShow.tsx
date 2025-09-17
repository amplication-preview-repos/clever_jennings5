import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";

export const PromoterConfigShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="Default Currency" source="defaultCurrency" />
        <TextField
          label="Default Payment Gateway"
          source="defaultPaymentGateway"
        />
        <TextField
          label="General Terms Conditions"
          source="generalTermsConditions"
        />
        <TextField label="ID" source="id" />
        <TextField
          label="Notification Settings"
          source="notificationSettings"
        />
        <TextField label="Privacy Policy" source="privacyPolicy" />
        <ReferenceField
          label="Promoter"
          source="promoter.id"
          reference="Promoter"
        >
          <TextField source={PROMOTER_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="Theme Settings" source="themeSettings" />
        <DateField source="updatedAt" label="Updated At" />
      </SimpleShowLayout>
    </Show>
  );
};
