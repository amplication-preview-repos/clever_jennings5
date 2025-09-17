import { JsonValue } from "type-fest";
import { Promoter } from "../promoter/Promoter";

export type PaymentMethod = {
  createdAt: Date;
  gatewayConfig: JsonValue;
  gatewayType?: "stripe" | "square" | "redsys";
  id: string;
  isActive: boolean;
  isDefault: boolean;
  promoter?: Promoter;
};
