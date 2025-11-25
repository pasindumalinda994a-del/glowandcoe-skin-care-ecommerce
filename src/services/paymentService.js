// Stripe Payment Service
// Note: For production, you'll need a backend endpoint to securely create checkout sessions
// This service is designed to work with a Supabase Edge Function or a simple backend API

import { loadStripe } from '@stripe/stripe-js';

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Initialize Stripe
let stripePromise = null;
if (stripePublishableKey) {
  stripePromise = loadStripe(stripePublishableKey);
}

export const getStripe = () => {
  if (!stripePublishableKey) {
    console.error('Stripe publishable key is not configured');
    return null;
  }
  return stripePromise;
};

/**
 * Create a Stripe Checkout Session
 * This should be called from a backend endpoint for security
 * For now, we'll create a function that can work with a Supabase Edge Function
 * 
 * @param {Object} checkoutData - Checkout data
 * @param {Array} checkoutData.items - Cart items
 * @param {Object} checkoutData.customerInfo - Customer information
 * @param {string} checkoutData.successUrl - Success redirect URL
 * @param {string} checkoutData.cancelUrl - Cancel redirect URL
 * @returns {Promise<Object>} Checkout session
 */
export const createCheckoutSession = async (checkoutData) => {
  try {
    const { items, customerInfo, successUrl, cancelUrl } = checkoutData;

    // Prepare line items for Stripe
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'aud', // Using AUD as per your price formatting
        product_data: {
          name: item.title,
          description: item.size ? `Size: ${item.size}` : undefined,
          images: item.image ? [item.image] : undefined,
        },
        unit_amount: Math.round(item.unitPrice * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    // For production, this should call your backend endpoint
    // Example: const response = await fetch('/api/create-checkout-session', { ... })

    // Since we don't have a backend, we'll use a Supabase Edge Function approach
    // You'll need to create a Supabase Edge Function that calls Stripe API
    const backendUrl = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_SUPABASE_FUNCTION_URL;

    if (!backendUrl) {
      throw new Error(
        'Backend URL not configured. Please set VITE_BACKEND_URL or create a Supabase Edge Function for checkout.'
      );
    }

    const response = await fetch(`${backendUrl}/create-checkout-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseAnonKey}`,
      },
      body: JSON.stringify({
        lineItems,
        customerEmail: customerInfo.email,
        customerName: `${customerInfo.firstName} ${customerInfo.lastName}`,
        shippingAddress: customerInfo.shippingAddress,
        successUrl,
        cancelUrl,
        metadata: {
          orderItems: JSON.stringify(items),
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend error response:', {
        status: response.status,
        statusText: response.statusText,
        body: errorText
      });

      let errorMessage = 'Failed to create checkout session';
      try {
        const errorData = JSON.parse(errorText);
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch (e) {
        // If not JSON, use the text as is
        errorMessage = errorText || errorMessage;
      }

      throw new Error(errorMessage);
    }

    const { sessionId } = await response.json();
    return { sessionId, success: true };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};

/**
 * Redirect to Stripe Checkout
 * @param {string} sessionId - Stripe Checkout Session ID
 */
export const redirectToCheckout = async (sessionId) => {
  try {
    const stripe = await getStripe();
    if (!stripe) {
      throw new Error('Stripe is not initialized');
    }

    const { error } = await stripe.redirectToCheckout({ sessionId });
    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error redirecting to checkout:', error);
    throw error;
  }
};

/**
 * Verify Stripe payment status
 * This should be called after redirect from Stripe
 * @param {string} sessionId - Stripe Checkout Session ID
 */
export const verifyPayment = async (sessionId) => {
  try {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_SUPABASE_FUNCTION_URL;

    if (!backendUrl) {
      throw new Error('Backend URL not configured');
    }

    const response = await fetch(`${backendUrl}/verify-payment?sessionId=${sessionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseAnonKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to verify payment');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw error;
  }
};

export const isStripeConfigured = () => {
  return Boolean(stripePublishableKey);
};

