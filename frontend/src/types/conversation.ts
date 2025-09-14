import { User } from './user';

export interface Conversation {
  id: number;
  developer: User;
  business: User;
  createdAt: string;
}