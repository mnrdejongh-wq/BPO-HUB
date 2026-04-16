const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

class PaymentService {
    async createPaymentIntent(amount, currency) {
        try {
            const paymentIntent = await stripe.paymentIntents.create({
                amount,
                currency,
            });
            return paymentIntent;
        } catch (error) {
            throw new Error('Payment processing failed');
        }
    }
}

module.exports = new PaymentService();