# Deployment Guide for Project7-Valcena

This guide covers the deployment process for both the Frontend (Vite React) and Backend (Supabase) components of the application.

## Architecture Overview: Separation of Concerns

Understanding the architecture is crucial for deployment:

*   **Frontend (Client-Side)**: Built with React and Vite. It runs in the user's browser. It handles the UI, product display, and cart management. It **cannot** securely hold secret keys (like Stripe Secret Key).
*   **Backend (Server-Side)**: Powered by Supabase.
    *   **Database**: Stores order information securely.
    *   **Edge Functions**: Serverless functions (`create-checkout-session`, `verify-payment`) that run securely on the server. These hold the `STRIPE_SECRET_KEY` and communicate with Stripe's API.
*   **Stripe**: The payment processor. The Frontend uses a "Publishable Key" to initialize Stripe. The Backend uses a "Secret Key" to create charges and verify payments.

## Prerequisites

*   [Node.js](https://nodejs.org/) installed.
*   [Supabase CLI](https://supabase.com/docs/guides/cli) installed (`npm install -g supabase`) OR locally (`npm install -D supabase`).
*   A Supabase project created.
*   A Stripe account with API keys.

## 1. Environment Setup

### Frontend (.env)
Ensure your `.env` file (or environment variables in your hosting provider like Vercel/Netlify) contains:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
VITE_SUPABASE_FUNCTION_URL=your_supabase_project_url/functions/v1
```

### Backend Secrets (Supabase)
**CRITICAL**: You must set the Stripe Secret Key in Supabase.

**Option A: Via Dashboard**
1.  Go to Supabase Dashboard -> Settings -> Edge Functions.
2.  Add `STRIPE_SECRET_KEY` with your `sk_live_...` value.

**Option B: Via CLI**
```bash
supabase secrets set STRIPE_SECRET_KEY=sk_live_...
# OR if using local install:
npx supabase secrets set STRIPE_SECRET_KEY=sk_live_...
```

## 2. Database Migration

Push your database schema to Supabase to create the `orders` and `order_items` tables.

```bash
supabase link --project-ref <your-project-id>
supabase db push
# OR
npx supabase link --project-ref <your-project-id>
npx supabase db push
```
*Note: If you haven't linked yet, you'll need your Project ID (found in Project Settings -> General).*

## 3. Deploy Edge Functions

Deploy the functions that handle payments.

```bash
supabase functions deploy create-checkout-session
supabase functions deploy verify-payment
# OR
npx supabase functions deploy create-checkout-session
npx supabase functions deploy verify-payment
```

## 4. Frontend Deployment

### Build
Run the build command to check for errors:
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel`
3.  Follow the prompts.
4.  **Important**: Add the Environment Variables from step 1 to Vercel Project Settings.

## 5. Verification

1.  Visit your deployed frontend URL.
2.  Add an item to the cart.
3.  Proceed to checkout.
4.  Ensure you are redirected to Stripe.
5.  Complete a test payment (or real payment if using live keys - **be careful**).
6.  Verify you are redirected back to the success page.
7.  Check the Supabase `orders` table to see the new record.
