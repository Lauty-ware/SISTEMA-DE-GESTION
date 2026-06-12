export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  PAST_DUE = 'PAST_DUE',
  CANCELED = 'CANCELED',
  EXPIRED = 'EXPIRED'
}

export class Subscription {
  constructor(
    public readonly id: string,
    public userId: string,
    public planId: string,
    public status: SubscriptionStatus,
    public currentPeriodStart: Date,
    public currentPeriodEnd: Date,
    public cancelAtPeriodEnd: boolean,
    public stripeSubscriptionId: string
  ) {}

  public renew(): void {
    this.status = SubscriptionStatus.ACTIVE;
    this.currentPeriodStart = new Date();
    this.currentPeriodEnd = new Date();
    this.currentPeriodEnd.setMonth(this.currentPeriodEnd.getMonth() + 1);
  }

  public cancel(): void {
    this.cancelAtPeriodEnd = true;
  }

  public markAsPastDue(): void {
    this.status = SubscriptionStatus.PAST_DUE;
  }
}