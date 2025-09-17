import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { PROMOTER_TITLE_FIELD } from "../promoter/PromoterTitle";

export const PromoterConfigList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"PromoterConfigs"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
