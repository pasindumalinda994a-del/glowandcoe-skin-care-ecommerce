import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FooterAnimation from '../components/FooterAnimation';
import { useCart } from '../context/CartContext';
import Image from '../components/Image';
import { formatPrice } from '../utils/price';
import SplitText from '../components/SplitText';
import { createCheckoutSession, redirectToCheckout, isStripeConfigured } from '../services/paymentService';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Australia',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setError('First name is required');
      return false;
    }
    if (!formData.lastName.trim()) {
      setError('Last name is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.address.trim()) {
      setError('Address is required');
      return false;
    }
    if (!formData.city.trim()) {
      setError('City is required');
      return false;
    }
    if (!formData.postalCode.trim()) {
      setError('Postal code is required');
      return false;
    }
    if (!formData.country.trim()) {
      setError('Country is required');
      return false;
    }
    return true;
  };

  const handleCheckout = async () => {
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }

    if (!validateForm()) {
      return;
    }

    if (!isStripeConfigured()) {
      setError('Payment system is not configured. Please contact support.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const successUrl = `${window.location.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${window.location.origin}/checkout/cancel`;

      const session = await createCheckoutSession({
        items,
        customerInfo: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          shippingAddress: {
            line1: formData.address,
            city: formData.city,
            postal_code: formData.postalCode,
            country: formData.country,
          },
        },
        successUrl,
        cancelUrl,
      });

      // Redirect to Stripe Checkout
      await redirectToCheckout(session.sessionId);
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err.message || 'Failed to process checkout. Please try again.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <FooterAnimation>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-obsidian mb-4">Your cart is empty</h1>
            <button
              onClick={() => navigate('/shop')}
              className="px-6 py-2 bg-obsidian text-pearl-white rounded-lg hover:bg-obsidian/90 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </FooterAnimation>
    );
  }

  return (
    <FooterAnimation>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-10">
          <SplitText
            text="Checkout"
            tag="h1"
            className="text-2xl font-bold text-obsidian mb-6"
            delay={60}
            duration={0.7}
            splitType="chars"
          />

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Customer details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow p-6">
                <SplitText
                  text="Contact information"
                  tag="h2"
                  className="text-lg font-semibold text-obsidian mb-4"
                  delay={40}
                  duration={0.6}
                  splitType="chars"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First name *"
                    required
                    className="border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last name *"
                    required
                    className="border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email *"
                    required
                    className="sm:col-span-2 border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone (optional)"
                    className="sm:col-span-2 border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow p-6">
                <SplitText
                  text="Shipping address"
                  tag="h2"
                  className="text-lg font-semibold text-obsidian mb-4"
                  delay={40}
                  duration={0.6}
                  splitType="chars"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Address *"
                    required
                    className="sm:col-span-2 border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City *"
                    required
                    className="border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                  <input
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="Postal code *"
                    required
                    className="border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="Country *"
                    required
                    className="border border-silk-silver rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-obsidian"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow p-6">
                <SplitText
                  text="Payment"
                  tag="h2"
                  className="text-lg font-semibold text-obsidian mb-4"
                  delay={40}
                  duration={0.6}
                  splitType="chars"
                />
                <p className="text-sm text-platinum-grey">
                  You will be redirected to Stripe's secure payment page to complete your purchase.
                </p>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="bg-white rounded-2xl shadow p-6 h-fit">
              <SplitText
                text="Order summary"
                tag="h2"
                className="text-lg font-semibold text-obsidian mb-4"
                delay={40}
                duration={0.6}
                splitType="chars"
              />
              <div className="space-y-4 mb-4 max-h-[50vh] overflow-auto">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-white border border-silk-silver/60">
                      <Image src={item.image} alt={item.title} className="w-full h-full object-cover" lazy={false} />
                    </div>
                    <div className="flex-1">
                      <div className="text-obsidian font-medium">{item.title}</div>
                      <div className="text-xs text-platinum-grey">{item.size ? `Size: ${item.size}` : ''} × {item.quantity}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-obsidian font-medium">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </div>
                      {item.quantity > 1 && (
                        <div className="text-xs text-platinum-grey">
                          {formatPrice(item.unitPrice)} each
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-obsidian mb-2">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-obsidian mb-4">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full h-11 rounded-lg bg-obsidian text-pearl-white hover:bg-obsidian/90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  'Complete Order'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </FooterAnimation>
  );
};

export default CheckoutPage;


