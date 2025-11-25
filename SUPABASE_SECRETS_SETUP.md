# Supabase Secrets Setup for Stripe

> [!IMPORTANT]
> **SECURITY WARNING**: Never commit your Stripe Secret Key (`sk_live_...`) to the repository or include it in frontend code.

## Instructions

You need to set the `STRIPE_SECRET_KEY` in your Supabase project so the Edge Functions can securely communicate with Stripe.

### Option 1: Using Supabase Dashboard (Easiest)

1.  Log in to your [Supabase Dashboard](https://supabase.com/dashboard).
2.  Select your project.
3.  Go to **Settings** (cog icon) -> **Edge Functions**.
4.  Look for a section called **Secrets** or **Environment Variables**.
5.  Click **Add new secret**.
6.  **Name**: `STRIPE_SECRET_KEY`
7.  **Value**: `sk_live_...8zDM` (The key you provided starting with `sk_live_`)
8.  Click **Save**.

### Option 2: Using Supabase CLI

If you have the Supabase CLI installed and linked to your project:

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_live_...8zDM
```

## Verification

After setting the secret, your `create-checkout-session` and `verify-payment` functions will be able to access `Deno.env.get('STRIPE_SECRET_KEY')`.
