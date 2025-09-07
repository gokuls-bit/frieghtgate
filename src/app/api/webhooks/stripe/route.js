import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { connectDB } from '@/lib/db';
import User from '@/models/User';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  const body = await request.text();
  const signature = headers().get('stripe-signature');

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.log(`Webhook signature verification failed: ${err.message}`);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }
  
  await connectDB();

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object;
      console.log('Checkout session completed for email:', session.customer_email);
      // Update user plan to 'premium'
      await User.findOneAndUpdate(
        { email: session.customer_email },
        { plan: 'premium' },
        { new: true }
      );
      break;
    }
    case 'customer.subscription.deleted': {
      const subscription = event.data.object;
      const customer = await stripe.customers.retrieve(subscription.customer);
      console.log('Subscription deleted for email:', customer.email);
      // Downgrade user plan to 'free'
      if (customer && !customer.deleted) {
        await User.findOneAndUpdate(
          { email: customer.email },
          { plan: 'free' }
        );
      }
      break;
    }
    default:
      console.log(`Unhandled Stripe event type: ${event.type}`);
  }

  return new NextResponse(null, { status: 200 });
}