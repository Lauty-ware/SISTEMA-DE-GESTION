import Stripe from 'stripe';
import { IPaymentGateway } from '../../application/ports/IPaymentGateway';

export class StripePaymentGateway implements IPaymentGateway {
  private readonly stripe: Stripe;

  constructor(apiKey: string = process.env.STRIPE_SECRET_KEY ?? '') {
    if (!apiKey) {
      throw new Error('STRIPE_SECRET_KEY is not configured');
    }

    this.stripe = new Stripe(apiKey, {
      apiVersion: '2023-10-16'
    });
  }

  async createSubscription(input: {
    customerId: string;
    priceId: string;
  }): Promise<{
    id: string;
    current_period_start: number;
    current_period_end: number;
  }> {
    const subscription = await this.stripe.subscriptions.create({
      customer: input.customerId,
      items: [{ price: input.priceId }],
      payment_behavior: 'default_incomplete',
      expand: ['latest_invoice.payment_intent']
    });

    return {
      id: subscription.id,
      current_period_start: subscription.current_period_start ?? 0,
      current_period_end: subscription.current_period_end ?? 0
    };
  }
}
