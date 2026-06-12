"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateSubscriptionUseCase = void 0;
const Subscription_1 = require("../../domain/entities/Subscription");
const UserId_1 = require("../../domain/value-objects/UserId");
class CreateSubscriptionUseCase {
    constructor(userRepository, subscriptionRepository, paymentGateway) {
        this.userRepository = userRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.paymentGateway = paymentGateway;
    }
    async execute(input) {
        const user = await this.userRepository.findById(new UserId_1.UserId(input.userId));
        if (!user) {
            throw new Error('User not found');
        }
        // Crear suscripción en Stripe
        const stripeSubscription = await this.paymentGateway.createSubscription({
            customerId: input.stripeCustomerId,
            priceId: input.priceId
        });
        const subscription = new Subscription_1.Subscription(crypto.randomUUID(), input.userId, input.planId, Subscription_1.SubscriptionStatus.ACTIVE, new Date(stripeSubscription.current_period_start * 1000), new Date(stripeSubscription.current_period_end * 1000), false, stripeSubscription.id);
        await this.subscriptionRepository.save(subscription);
        user.assignSubscription(subscription.id);
        await this.userRepository.save(user);
        return subscription;
    }
}
exports.CreateSubscriptionUseCase = CreateSubscriptionUseCase;
