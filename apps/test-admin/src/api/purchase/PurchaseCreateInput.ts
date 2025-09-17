import { PurchaseCancellationWhereUniqueInput } from "../purchaseCancellation/PurchaseCancellationWhereUniqueInput";
import { Decimal } from "decimal.js";
import { CustomerWhereUniqueInput } from "../customer/CustomerWhereUniqueInput";
import { EventWhereUniqueInput } from "../event/EventWhereUniqueInput";
import { PromoterWhereUniqueInput } from "../promoter/PromoterWhereUniqueInput";
import { RrppWhereUniqueInput } from "../rrpp/RrppWhereUniqueInput";
import { TicketEntryCreateNestedManyWithoutPurchasesInput } from "./TicketEntryCreateNestedManyWithoutPurchasesInput";

export type PurchaseCreateInput = {
  cancellation?: PurchaseCancellationWhereUniqueInput | null;
  commissionAmount?: Decimal | null;
  customer: CustomerWhereUniqueInput;
  event: EventWhereUniqueInput;
  liquidationStatus: "pending" | "liquidated" | "cancelled";
  paymentMethod: "card" | "transfer" | "cash" | "other";
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
  promoter?: PromoterWhereUniqueInput | null;
  purchaseType: "online" | "physical" | "invitation";
  reference: string;
  rrpp?: RrppWhereUniqueInput | null;
  ticketEntries?: TicketEntryCreateNestedManyWithoutPurchasesInput;
  totalAmount: Decimal;
};
