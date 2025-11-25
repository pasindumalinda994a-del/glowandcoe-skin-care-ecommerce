# Stripe Payment Integration Setup Guide

This guide will help you set up Stripe payment integration for your Valcena e-commerce website.

## Prerequisites

1. A Stripe account (sign up at https://stripe.com)
2. Supabase project with database tables for orders
3. Backend endpoint for creating Stripe checkout sessions (see options below)

## Step 1: Get Your Stripe API Keys

1. Log in to your [Stripe Dashboard](https:hb//dasoard.stripe.com)
2. Go to **Developers** → **API keys**
3. Copy your **Publishable key** (starts with `pk_test_` for test mode or `pk_live_` for production)
4. Copy your **Secret key** (starts with `sk_test_` for test mode or `sk_live_` for production)
   - ⚠️ **Never expose your secret key in frontend code!**

## Step 2: Set Up Environment Variables

Create a `.env` file in the root of your project (or update your existing one) with:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
VITE_BACKEND_URL=https://your-backend-url.com
# OR if using Supabase Edge Functions:
VITE_SUPABASE_FUNCTION_URL=https://your-project.supabase.co/functions/v1
```

## Step 3: Create Supabase Database Tables

Run these SQL commands in your Supabase SQL Editor to create the necessary tables:

### Orders Table

```sql
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  stripe_session_id TEXT UNIQUE,
  stripe_payment_intent_id TEXT,
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  customer_phone TEXT,
  shipping_address JSONB,
  billing_address JSONB,
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  tax DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'AUD',
  status TEXT DEFAULT 'pending',
  payment_status TEXT DEFAULT 'pending',
  shipping_status TEXT DEFAULT 'pending',
  notes TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_orders_stripe_session_id ON orders(stripe_session_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
```

### Order Items Table

```sql
CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT,
  product_title TEXT NOT NULL,
  product_image TEXT,
  size TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  discount TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
```

## Step 4: Set Up Backend Endpoint

You need a backend endpoint to securely create Stripe checkout sessions. Choose one of the following options:

### Option A: Supabase Edge Function (Recommended)

1. Install Supabase CLI: `npm install -g supabase`
2. Initialize Supabase in your project: `supabase init`
3. Create a new function: `supabase functions new create-checkout-session`
4. Copy the code from `supabase-functions/create-checkout-session/index.ts` (see below)
5. Deploy: `supabase functions deploy create-checkout-session`

**Set environment variables in Supabase Dashboard:**
- Go to **Project Settings** → **Edge Functions** → **Secrets**
- Add `STRIPE_SECRET_KEY` with your Stripe secret key

### Option B: Simple Node.js/Express Backend

Create a simple Express server with the endpoint (see `backend-example/server.js`)

### Option C: Serverless Function (Vercel, Netlify, etc.)

Deploy a serverless function that handles checkout session creation.

## Step 5: Test the Integration

1. Use Stripe test cards:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
   - Any future expiry date and any CVC

2. Test the checkout flow:
   - Add items to cart
   - Go to checkout page
   - Fill in customer information
   - Click "Complete Order"
   - You should be redirected to Stripe Checkout
   - Complete payment with test card
   - You should be redirected to success page

## Step 6: Set Up Webhooks (Optional but Recommended)

To automatically update order status when payments are completed:

1. Go to Stripe Dashboard → **Developers** → **Webhooks**
2. Add endpoint: `https://your-backend-url.com/webhook/stripe`
3. Select events: `checkout.session.completed`, `payment_intent.succeeded`
4. Copy webhook signing secret to your backend

## Production Checklist

- [ ] Switch to Stripe live keys (`pk_live_` and `sk_live_`)
- [ ] Update environment variables with production values
- [ ] Set up webhook endpoint for production
- [ ] Test with real payment (small amount)
- [ ] Set up order fulfillment workflow
- [ ] Configure email notifications for orders
- [ ] Set up error monitoring

## Troubleshooting

### "Backend URL not configured" error
- Make sure `VITE_BACKEND_URL` or `VITE_SUPABASE_FUNCTION_URL` is set in your `.env` file
- Restart your development server after adding environment variables

### "Stripe publishable key is not configured" error
- Make sure `VITE_STRIPE_PUBLISHABLE_KEY` is set in your `.env` file
- The key should start with `pk_test_` or `pk_live_`

### Payment succeeds but order not saved
- Check Supabase table permissions
- Verify backend endpoint is working correctly
- Check browser console and network tab for errors

### CORS errors
- Make sure your backend allows requests from your frontend domain
- Configure CORS headers in your backend endpoint

## Support

For Stripe-specific issues, refer to:
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Checkout Guide](https://stripe.com/docs/payments/checkout)

For Supabase issues:
- [Supabase Documentation](https://supabase.com/docs)

