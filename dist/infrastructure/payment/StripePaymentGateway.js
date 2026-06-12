"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripePaymentGateway = void 0;
const stripe_1 = __importDefault(require("stripe"));
class StripePaymentGateway {
    constructor(apiKey = process.env.STRIPE_SECRET_KEY ?? '') {
        if (!apiKey) {
            throw new Error('STRIPE_SECRET_KEY is not configured');
        }
        this.stripe = new stripe_1.default(apiKey, {
            apiVersion: '2023-10-16'
        });
    }
    async createSubscription(input) {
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
exports.StripePaymentGateway = StripePaymentGateway;
