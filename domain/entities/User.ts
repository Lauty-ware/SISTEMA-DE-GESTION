import { Email } from '../value-objects/Email';
import { UserId } from '../value-objects/UserId';

export class User {
  constructor(
    public readonly id: UserId,
    public readonly email: Email,
    public name: string,
    public passwordHash: string,
    public subscriptionId: string | null,
    public createdAt: Date,
    public updatedAt: Date
  ) {}

  public updateProfile(name: string): void {
    this.name = name;
    this.updatedAt = new Date();
  }

  public assignSubscription(subscriptionId: string): void {
    this.subscriptionId = subscriptionId;
    this.updatedAt = new Date();
  }
}