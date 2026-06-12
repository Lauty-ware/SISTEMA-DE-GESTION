import { Subscription } from '../entities/Subscription';

export interface ISubscriptionRepository {
  save(subscription: Subscription): Promise<void>;
  findById(id: string): Promise<Subscription | null>;
  findAll(): Promise<Subscription[]>;
}
