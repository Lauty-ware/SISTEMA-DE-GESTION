import { Subscription, SubscriptionStatus } from '../../domain/entities/Subscription';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { UserId } from '../../domain/value-objects/UserId';
import { ISubscriptionRepository } from '../../domain/repositories/ISubscriptionRepository';
import { IPaymentGateway } from '../ports/IPaymentGateway';

interface CreateSubscriptionInput {
  userId: string;
  planId: string;
  stripeCustomerId: string;
  priceId: string;
}

export class CreateSubscriptionUseCase {
  constructor(
    private userRepository: IUserRepository,
    private subscriptionRepository: ISubscriptionRepository,
    private paymentGateway: IPaymentGateway
  ) {}

  async execute(input: CreateSubscriptionInput): Promise<Subscription> {
    const user = await this.userRepository.findById(new UserId(input.userId));
    
    if (!user) {
      throw new Error('User not found');
    }

    // Crear suscripción en Stripe
    const stripeSubscription = await this.paymentGateway.createSubscription({
      customerId: input.stripeCustomerId,
      priceId: input.priceId
    });

    const subscription = new Subscription(
      crypto.randomUUID(),
      input.userId,
      input.planId,
      SubscriptionStatus.ACTIVE,
      new Date(stripeSubscription.current_period_start * 1000),
      new Date(stripeSubscription.current_period_end * 1000),
      false,
      stripeSubscription.id
    );

    await this.subscriptionRepository.save(subscription);
    user.assignSubscription(subscription.id);
    await this.userRepository.save(user);

    return subscription;
  }
}