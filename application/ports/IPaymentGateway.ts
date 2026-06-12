export interface IPaymentGateway {
  createSubscription(input: {
    customerId: string;
    priceId: string;
  }): Promise<{
    id: string;
    current_period_start: number;
    current_period_end: number;
  }>;
}
