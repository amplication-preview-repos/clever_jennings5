import { RabbitMQModule } from "./rabbitmq/rabbitmq.module";
import { Module } from "@nestjs/common";
import { PromoterModule } from "./promoter/promoter.module";
import { PromoterConfigModule } from "./promoterConfig/promoterConfig.module";
import { EventModule } from "./event/event.module";
import { EventCategoryModule } from "./eventCategory/eventCategory.module";
import { TicketTypeModule } from "./ticketType/ticketType.module";
import { EntryModule } from "./entry/entry.module";
import { TicketEntryModule } from "./ticketEntry/ticketEntry.module";
import { InvitationEntryModule } from "./invitationEntry/invitationEntry.module";
import { RrppModule } from "./rrpp/rrpp.module";
import { RrppPromoterModule } from "./rrppPromoter/rrppPromoter.module";
import { RrppCommissionModule } from "./rrppCommission/rrppCommission.module";
import { RrppRewardModule } from "./rrppReward/rrppReward.module";
import { RrppRewardConfigModule } from "./rrppRewardConfig/rrppRewardConfig.module";
import { RrppLiquidationModule } from "./rrppLiquidation/rrppLiquidation.module";
import { RrppSupervisorLiquidationModule } from "./rrppSupervisorLiquidation/rrppSupervisorLiquidation.module";
import { AddressModule } from "./address/address.module";
import { EventCancellationModule } from "./eventCancellation/eventCancellation.module";
import { PurchaseCancellationModule } from "./purchaseCancellation/purchaseCancellation.module";
import { PurchaseModule } from "./purchase/purchase.module";
import { UserAccountModule } from "./userAccount/userAccount.module";
import { RrppEventModule } from "./rrppEvent/rrppEvent.module";
import { PaymentMethodModule } from "./paymentMethod/paymentMethod.module";
import { PriceTierModule } from "./priceTier/priceTier.module";
import { RrppRewardEarnedModule } from "./rrppRewardEarned/rrppRewardEarned.module";
import { CustomerModule } from "./customer/customer.module";
import { InvitationModule } from "./invitation/invitation.module";
import { InvitationConfigModule } from "./invitationConfig/invitationConfig.module";
import { TicketAvailabilityModule } from "./ticketAvailability/ticketAvailability.module";
import { RrppSupervisorCommissionModule } from "./rrppSupervisorCommission/rrppSupervisorCommission.module";
import { UserModule } from "./user/user.module";
import { HealthModule } from "./health/health.module";
import { PrismaModule } from "./prisma/prisma.module";
import { SecretsManagerModule } from "./providers/secrets/secretsManager.module";
import { ServeStaticModule } from "@nestjs/serve-static";
import { ServeStaticOptionsService } from "./serveStaticOptions.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";

@Module({
  controllers: [],
  imports: [
    RabbitMQModule,
    PromoterModule,
    PromoterConfigModule,
    EventModule,
    EventCategoryModule,
    TicketTypeModule,
    EntryModule,
    TicketEntryModule,
    InvitationEntryModule,
    RrppModule,
    RrppPromoterModule,
    RrppCommissionModule,
    RrppRewardModule,
    RrppRewardConfigModule,
    RrppLiquidationModule,
    RrppSupervisorLiquidationModule,
    AddressModule,
    EventCancellationModule,
    PurchaseCancellationModule,
    PurchaseModule,
    UserAccountModule,
    RrppEventModule,
    PaymentMethodModule,
    PriceTierModule,
    RrppRewardEarnedModule,
    CustomerModule,
    InvitationModule,
    InvitationConfigModule,
    TicketAvailabilityModule,
    RrppSupervisorCommissionModule,
    UserModule,
    HealthModule,
    PrismaModule,
    SecretsManagerModule,
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRootAsync({
      useClass: ServeStaticOptionsService,
    }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: (configService: ConfigService) => {
        const playground = configService.get("GRAPHQL_PLAYGROUND");
        const introspection = configService.get("GRAPHQL_INTROSPECTION");
        return {
          autoSchemaFile: "schema.graphql",
          sortSchema: true,
          playground,
          introspection: playground || introspection,
        };
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }),
  ],
  providers: [],
})
export class AppModule {}
