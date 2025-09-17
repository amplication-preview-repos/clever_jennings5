import React, { useEffect, useState } from "react";
import { Admin, DataProvider, Resource } from "react-admin";
import dataProvider from "./data-provider/graphqlDataProvider";
import { theme } from "./theme/theme";
import Login from "./Login";
import "./App.scss";
import Dashboard from "./pages/Dashboard";
import { PromoterList } from "./promoter/PromoterList";
import { PromoterCreate } from "./promoter/PromoterCreate";
import { PromoterEdit } from "./promoter/PromoterEdit";
import { PromoterShow } from "./promoter/PromoterShow";
import { PromoterConfigList } from "./promoterConfig/PromoterConfigList";
import { PromoterConfigCreate } from "./promoterConfig/PromoterConfigCreate";
import { PromoterConfigEdit } from "./promoterConfig/PromoterConfigEdit";
import { PromoterConfigShow } from "./promoterConfig/PromoterConfigShow";
import { EventList } from "./event/EventList";
import { EventCreate } from "./event/EventCreate";
import { EventEdit } from "./event/EventEdit";
import { EventShow } from "./event/EventShow";
import { EventCategoryList } from "./eventCategory/EventCategoryList";
import { EventCategoryCreate } from "./eventCategory/EventCategoryCreate";
import { EventCategoryEdit } from "./eventCategory/EventCategoryEdit";
import { EventCategoryShow } from "./eventCategory/EventCategoryShow";
import { TicketTypeList } from "./ticketType/TicketTypeList";
import { TicketTypeCreate } from "./ticketType/TicketTypeCreate";
import { TicketTypeEdit } from "./ticketType/TicketTypeEdit";
import { TicketTypeShow } from "./ticketType/TicketTypeShow";
import { EntryList } from "./entry/EntryList";
import { EntryCreate } from "./entry/EntryCreate";
import { EntryEdit } from "./entry/EntryEdit";
import { EntryShow } from "./entry/EntryShow";
import { TicketEntryList } from "./ticketEntry/TicketEntryList";
import { TicketEntryCreate } from "./ticketEntry/TicketEntryCreate";
import { TicketEntryEdit } from "./ticketEntry/TicketEntryEdit";
import { TicketEntryShow } from "./ticketEntry/TicketEntryShow";
import { InvitationEntryList } from "./invitationEntry/InvitationEntryList";
import { InvitationEntryCreate } from "./invitationEntry/InvitationEntryCreate";
import { InvitationEntryEdit } from "./invitationEntry/InvitationEntryEdit";
import { InvitationEntryShow } from "./invitationEntry/InvitationEntryShow";
import { RrppList } from "./rrpp/RrppList";
import { RrppCreate } from "./rrpp/RrppCreate";
import { RrppEdit } from "./rrpp/RrppEdit";
import { RrppShow } from "./rrpp/RrppShow";
import { RrppPromoterList } from "./rrppPromoter/RrppPromoterList";
import { RrppPromoterCreate } from "./rrppPromoter/RrppPromoterCreate";
import { RrppPromoterEdit } from "./rrppPromoter/RrppPromoterEdit";
import { RrppPromoterShow } from "./rrppPromoter/RrppPromoterShow";
import { RrppCommissionList } from "./rrppCommission/RrppCommissionList";
import { RrppCommissionCreate } from "./rrppCommission/RrppCommissionCreate";
import { RrppCommissionEdit } from "./rrppCommission/RrppCommissionEdit";
import { RrppCommissionShow } from "./rrppCommission/RrppCommissionShow";
import { RrppRewardList } from "./rrppReward/RrppRewardList";
import { RrppRewardCreate } from "./rrppReward/RrppRewardCreate";
import { RrppRewardEdit } from "./rrppReward/RrppRewardEdit";
import { RrppRewardShow } from "./rrppReward/RrppRewardShow";
import { RrppRewardConfigList } from "./rrppRewardConfig/RrppRewardConfigList";
import { RrppRewardConfigCreate } from "./rrppRewardConfig/RrppRewardConfigCreate";
import { RrppRewardConfigEdit } from "./rrppRewardConfig/RrppRewardConfigEdit";
import { RrppRewardConfigShow } from "./rrppRewardConfig/RrppRewardConfigShow";
import { RrppLiquidationList } from "./rrppLiquidation/RrppLiquidationList";
import { RrppLiquidationCreate } from "./rrppLiquidation/RrppLiquidationCreate";
import { RrppLiquidationEdit } from "./rrppLiquidation/RrppLiquidationEdit";
import { RrppLiquidationShow } from "./rrppLiquidation/RrppLiquidationShow";
import { RrppSupervisorLiquidationList } from "./rrppSupervisorLiquidation/RrppSupervisorLiquidationList";
import { RrppSupervisorLiquidationCreate } from "./rrppSupervisorLiquidation/RrppSupervisorLiquidationCreate";
import { RrppSupervisorLiquidationEdit } from "./rrppSupervisorLiquidation/RrppSupervisorLiquidationEdit";
import { RrppSupervisorLiquidationShow } from "./rrppSupervisorLiquidation/RrppSupervisorLiquidationShow";
import { AddressList } from "./address/AddressList";
import { AddressCreate } from "./address/AddressCreate";
import { AddressEdit } from "./address/AddressEdit";
import { AddressShow } from "./address/AddressShow";
import { EventCancellationList } from "./eventCancellation/EventCancellationList";
import { EventCancellationCreate } from "./eventCancellation/EventCancellationCreate";
import { EventCancellationEdit } from "./eventCancellation/EventCancellationEdit";
import { EventCancellationShow } from "./eventCancellation/EventCancellationShow";
import { PurchaseCancellationList } from "./purchaseCancellation/PurchaseCancellationList";
import { PurchaseCancellationCreate } from "./purchaseCancellation/PurchaseCancellationCreate";
import { PurchaseCancellationEdit } from "./purchaseCancellation/PurchaseCancellationEdit";
import { PurchaseCancellationShow } from "./purchaseCancellation/PurchaseCancellationShow";
import { PurchaseList } from "./purchase/PurchaseList";
import { PurchaseCreate } from "./purchase/PurchaseCreate";
import { PurchaseEdit } from "./purchase/PurchaseEdit";
import { PurchaseShow } from "./purchase/PurchaseShow";
import { UserAccountList } from "./userAccount/UserAccountList";
import { UserAccountCreate } from "./userAccount/UserAccountCreate";
import { UserAccountEdit } from "./userAccount/UserAccountEdit";
import { UserAccountShow } from "./userAccount/UserAccountShow";
import { RrppEventList } from "./rrppEvent/RrppEventList";
import { RrppEventCreate } from "./rrppEvent/RrppEventCreate";
import { RrppEventEdit } from "./rrppEvent/RrppEventEdit";
import { RrppEventShow } from "./rrppEvent/RrppEventShow";
import { PaymentMethodList } from "./paymentMethod/PaymentMethodList";
import { PaymentMethodCreate } from "./paymentMethod/PaymentMethodCreate";
import { PaymentMethodEdit } from "./paymentMethod/PaymentMethodEdit";
import { PaymentMethodShow } from "./paymentMethod/PaymentMethodShow";
import { PriceTierList } from "./priceTier/PriceTierList";
import { PriceTierCreate } from "./priceTier/PriceTierCreate";
import { PriceTierEdit } from "./priceTier/PriceTierEdit";
import { PriceTierShow } from "./priceTier/PriceTierShow";
import { RrppRewardEarnedList } from "./rrppRewardEarned/RrppRewardEarnedList";
import { RrppRewardEarnedCreate } from "./rrppRewardEarned/RrppRewardEarnedCreate";
import { RrppRewardEarnedEdit } from "./rrppRewardEarned/RrppRewardEarnedEdit";
import { RrppRewardEarnedShow } from "./rrppRewardEarned/RrppRewardEarnedShow";
import { CustomerList } from "./customer/CustomerList";
import { CustomerCreate } from "./customer/CustomerCreate";
import { CustomerEdit } from "./customer/CustomerEdit";
import { CustomerShow } from "./customer/CustomerShow";
import { InvitationList } from "./invitation/InvitationList";
import { InvitationCreate } from "./invitation/InvitationCreate";
import { InvitationEdit } from "./invitation/InvitationEdit";
import { InvitationShow } from "./invitation/InvitationShow";
import { InvitationConfigList } from "./invitationConfig/InvitationConfigList";
import { InvitationConfigCreate } from "./invitationConfig/InvitationConfigCreate";
import { InvitationConfigEdit } from "./invitationConfig/InvitationConfigEdit";
import { InvitationConfigShow } from "./invitationConfig/InvitationConfigShow";
import { TicketAvailabilityList } from "./ticketAvailability/TicketAvailabilityList";
import { TicketAvailabilityCreate } from "./ticketAvailability/TicketAvailabilityCreate";
import { TicketAvailabilityEdit } from "./ticketAvailability/TicketAvailabilityEdit";
import { TicketAvailabilityShow } from "./ticketAvailability/TicketAvailabilityShow";
import { RrppSupervisorCommissionList } from "./rrppSupervisorCommission/RrppSupervisorCommissionList";
import { RrppSupervisorCommissionCreate } from "./rrppSupervisorCommission/RrppSupervisorCommissionCreate";
import { RrppSupervisorCommissionEdit } from "./rrppSupervisorCommission/RrppSupervisorCommissionEdit";
import { RrppSupervisorCommissionShow } from "./rrppSupervisorCommission/RrppSupervisorCommissionShow";
import { UserList } from "./user/UserList";
import { UserCreate } from "./user/UserCreate";
import { UserEdit } from "./user/UserEdit";
import { UserShow } from "./user/UserShow";
import { jwtAuthProvider } from "./auth-provider/ra-auth-jwt";

const App = (): React.ReactElement => {
  return (
    <div className="App">
      <Admin
        title={"Test"}
        dataProvider={dataProvider}
        authProvider={jwtAuthProvider}
        theme={theme}
        dashboard={Dashboard}
        loginPage={Login}
      >
        <Resource
          name="Promoter"
          list={PromoterList}
          edit={PromoterEdit}
          create={PromoterCreate}
          show={PromoterShow}
        />
        <Resource
          name="PromoterConfig"
          list={PromoterConfigList}
          edit={PromoterConfigEdit}
          create={PromoterConfigCreate}
          show={PromoterConfigShow}
        />
        <Resource
          name="Event"
          list={EventList}
          edit={EventEdit}
          create={EventCreate}
          show={EventShow}
        />
        <Resource
          name="EventCategory"
          list={EventCategoryList}
          edit={EventCategoryEdit}
          create={EventCategoryCreate}
          show={EventCategoryShow}
        />
        <Resource
          name="TicketType"
          list={TicketTypeList}
          edit={TicketTypeEdit}
          create={TicketTypeCreate}
          show={TicketTypeShow}
        />
        <Resource
          name="Entry"
          list={EntryList}
          edit={EntryEdit}
          create={EntryCreate}
          show={EntryShow}
        />
        <Resource
          name="TicketEntry"
          list={TicketEntryList}
          edit={TicketEntryEdit}
          create={TicketEntryCreate}
          show={TicketEntryShow}
        />
        <Resource
          name="InvitationEntry"
          list={InvitationEntryList}
          edit={InvitationEntryEdit}
          create={InvitationEntryCreate}
          show={InvitationEntryShow}
        />
        <Resource
          name="Rrpp"
          list={RrppList}
          edit={RrppEdit}
          create={RrppCreate}
          show={RrppShow}
        />
        <Resource
          name="RrppPromoter"
          list={RrppPromoterList}
          edit={RrppPromoterEdit}
          create={RrppPromoterCreate}
          show={RrppPromoterShow}
        />
        <Resource
          name="RrppCommission"
          list={RrppCommissionList}
          edit={RrppCommissionEdit}
          create={RrppCommissionCreate}
          show={RrppCommissionShow}
        />
        <Resource
          name="RrppReward"
          list={RrppRewardList}
          edit={RrppRewardEdit}
          create={RrppRewardCreate}
          show={RrppRewardShow}
        />
        <Resource
          name="RrppRewardConfig"
          list={RrppRewardConfigList}
          edit={RrppRewardConfigEdit}
          create={RrppRewardConfigCreate}
          show={RrppRewardConfigShow}
        />
        <Resource
          name="RrppLiquidation"
          list={RrppLiquidationList}
          edit={RrppLiquidationEdit}
          create={RrppLiquidationCreate}
          show={RrppLiquidationShow}
        />
        <Resource
          name="RrppSupervisorLiquidation"
          list={RrppSupervisorLiquidationList}
          edit={RrppSupervisorLiquidationEdit}
          create={RrppSupervisorLiquidationCreate}
          show={RrppSupervisorLiquidationShow}
        />
        <Resource
          name="Address"
          list={AddressList}
          edit={AddressEdit}
          create={AddressCreate}
          show={AddressShow}
        />
        <Resource
          name="EventCancellation"
          list={EventCancellationList}
          edit={EventCancellationEdit}
          create={EventCancellationCreate}
          show={EventCancellationShow}
        />
        <Resource
          name="PurchaseCancellation"
          list={PurchaseCancellationList}
          edit={PurchaseCancellationEdit}
          create={PurchaseCancellationCreate}
          show={PurchaseCancellationShow}
        />
        <Resource
          name="Purchase"
          list={PurchaseList}
          edit={PurchaseEdit}
          create={PurchaseCreate}
          show={PurchaseShow}
        />
        <Resource
          name="UserAccount"
          list={UserAccountList}
          edit={UserAccountEdit}
          create={UserAccountCreate}
          show={UserAccountShow}
        />
        <Resource
          name="RrppEvent"
          list={RrppEventList}
          edit={RrppEventEdit}
          create={RrppEventCreate}
          show={RrppEventShow}
        />
        <Resource
          name="PaymentMethod"
          list={PaymentMethodList}
          edit={PaymentMethodEdit}
          create={PaymentMethodCreate}
          show={PaymentMethodShow}
        />
        <Resource
          name="PriceTier"
          list={PriceTierList}
          edit={PriceTierEdit}
          create={PriceTierCreate}
          show={PriceTierShow}
        />
        <Resource
          name="RrppRewardEarned"
          list={RrppRewardEarnedList}
          edit={RrppRewardEarnedEdit}
          create={RrppRewardEarnedCreate}
          show={RrppRewardEarnedShow}
        />
        <Resource
          name="Customer"
          list={CustomerList}
          edit={CustomerEdit}
          create={CustomerCreate}
          show={CustomerShow}
        />
        <Resource
          name="Invitation"
          list={InvitationList}
          edit={InvitationEdit}
          create={InvitationCreate}
          show={InvitationShow}
        />
        <Resource
          name="InvitationConfig"
          list={InvitationConfigList}
          edit={InvitationConfigEdit}
          create={InvitationConfigCreate}
          show={InvitationConfigShow}
        />
        <Resource
          name="TicketAvailability"
          list={TicketAvailabilityList}
          edit={TicketAvailabilityEdit}
          create={TicketAvailabilityCreate}
          show={TicketAvailabilityShow}
        />
        <Resource
          name="RrppSupervisorCommission"
          list={RrppSupervisorCommissionList}
          edit={RrppSupervisorCommissionEdit}
          create={RrppSupervisorCommissionCreate}
          show={RrppSupervisorCommissionShow}
        />
        <Resource
          name="User"
          list={UserList}
          edit={UserEdit}
          create={UserCreate}
          show={UserShow}
        />
      </Admin>
    </div>
  );
};

export default App;
