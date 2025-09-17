import { PurchaseCancellation } from "../purchaseCancellation/PurchaseCancellation";
import { Decimal } from "decimal.js";
import { Customer } from "../customer/Customer";
import { Event } from "../event/Event";
import { Promoter } from "../promoter/Promoter";
import { Rrpp } from "../rrpp/Rrpp";
import { TicketEntry } from "../ticketEntry/TicketEntry";

export type Purchase = {
  cancellation?: PurchaseCancellation | null;
  commissionAmount: Decimal | null;
  createdAt: Date;
  customer?: Customer;
  event?: Event;
  id: string;
  liquidationStatus?: "pending" | "liquidated" | "cancelled";
  paymentMethod?: "card" | "transfer" | "cash" | "other";
  paymentStatus?: "pending" | "completed" | "failed" | "refunded";
  promoter?: Promoter | null;
  purchaseType?: "online" | "physical" | "invitation";
  reference: string;
  rrpp?: Rrpp | null;
  ticketEntries?: Array<TicketEntry>;
  totalAmount: Decimal;
  updatedAt: Date;
};
