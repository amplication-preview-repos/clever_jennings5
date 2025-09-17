import { PurchaseCancellationWhereUniqueInput } from "../purchaseCancellation/PurchaseCancellationWhereUniqueInput";
import { DecimalNullableFilter } from "../../util/DecimalNullableFilter";
import { DateTimeFilter } from "../../util/DateTimeFilter";
import { CustomerWhereUniqueInput } from "../customer/CustomerWhereUniqueInput";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketEntryListRelationFilter } from "../ticketEntry/TicketEntryListRelationFilter";
import { DecimalFilter } from "../../util/DecimalFilter";

export type PurchaseWhereInput = {
  cancellation?: PurchaseCancellationWhereUniqueInput;
  commissionAmount?: DecimalNullableFilter;
  createdAt?: DateTimeFilter;
  customer?: CustomerWhereUniqueInput;
  event?: EventWhereUniqueInput;
  id?: StringFilter;
  liquidationStatus?: "pending" | "liquidated" | "cancelled";
  paymentMethod?: "card" | "transfer" | "cash" | "other";
  paymentStatus?: "pending" | "completed" | "failed" | "refunded";
  promoter?: PromoterWhereUniqueInput;
  purchaseType?: "online" | "physical" | "invitation";
  reference?: StringFilter;
  rrpp?: RrppWhereUniqueInput;
  ticketEntries?: TicketEntryListRelationFilter;
  totalAmount?: DecimalFilter;
  updatedAt?: DateTimeFilter;
};
