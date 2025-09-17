import { Event } from "../event/Event";

export type EventCategory = {
  color: string;
  createdAt: Date;
  description: string | null;
  events?: Array<Event>;
  icon: string | null;
  id: string;
  name: string;
};
