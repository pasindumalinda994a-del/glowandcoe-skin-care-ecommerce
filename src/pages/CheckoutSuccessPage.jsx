import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FooterAnimation from '../components/FooterAnimation';
import { verifyPayment } from '../services/paymentService';
import { getOrderBySessionId } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/price';
import SplitText from '../components/SplitText';

const CheckoutSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { clear } = useCart();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    
    if (!sessionId) {
      setError('No session ID found');
      setLoading(false);
      return;
    }

    const processPayment = async () => {
      try {
        // Verify payment with backend
        const paymentData = await verifyPayment(sessionId);
        
        if (paymentData.paymentStatus === 'paid') {
          // Get order details
          const orderData = await getOrderBySessionId(sessionId);
          setOrder(orderData);
          
          // Clear cart after successful payment
          clear();
        } else {
          setError('Payment verification failed');
        }
      } catch (err) {
        console.error('Error processing payment:', err);
        setError(err.message || 'Failed to verify payment');
      } finally {
        setLoading(false);
      }
    };

    processPayment();
  }, [searchParams, clear]);

  if (loading) {
    return (
      <FooterAnimation>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-obsidian mx-auto mb-4"></div>
            <p className="text-obsidian">Verifying your payment...</p>
          </div>
        </div>
      </FooterAnimation>
    );
  }

  if (error) {
    return (
      <FooterAnimation>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20">
          <div className="max-w-2xl mx-auto px-6 lg:px-12 py-10">
            <div className="bg-white rounded-2xl shadow p-8 text-center">
              <div className="text-red-500 text-5xl mb-4">✕</div>
              <h1 className="text-2xl font-bold text-obsidian mb-4">Payment Verification Failed</h1>
              <p className="text-platinum-grey mb-6">{error}</p>
              <button
                onClick={() => navigate('/checkout')}
                className="px-6 py-2 bg-obsidian text-pearl-white rounded-lg hover:bg-obsidian/90 transition"
              >
                Return to Checkout
              </button>
            </div>
          </div>
        </div>
      </FooterAnimation>
    );
  }

  return (
    <FooterAnimation>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-12 py-10">
          <div className="bg-white rounded-2xl shadow p-8">
            <div className="text-center mb-8">
              <div className="text-green-500 text-5xl mb-4">✓</div>
              <SplitText
                text="Payment Successful!"
                tag="h1"
                className="text-2xl font-bold text-obsidian mb-2"
                delay={40}
                duration={0.6}
                splitType="chars"
              />
              <p className="text-platinum-grey">
                Thank you for your purchase. Your order has been confirmed.
              </p>
            </div>

            {order && (
              <div className="border-t border-silk-silver pt-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-platinum-grey">Order ID:</span>
                  <span className="text-obsidian font-medium">#{order.id}</span>
                </div>
                {order.customerEmail && (
                  <div className="flex justify-between">
                    <span className="text-platinum-grey">Email:</span>
                    <span className="text-obsidian">{order.customerEmail}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-platinum-grey">Total:</span>
                  <span className="text-obsidian font-bold">{formatPrice(order.total)}</span>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-silk-silver">
              <p className="text-sm text-platinum-grey mb-4">
                A confirmation email has been sent to your email address with order details and tracking information.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/shop')}
                  className="flex-1 px-6 py-2 bg-obsidian text-pearl-white rounded-lg hover:bg-obsidian/90 transition"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 px-6 py-2 border border-obsidian text-obsidian rounded-lg hover:bg-obsidian/5 transition"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterAnimation>
  );
};

export default CheckoutSuccessPage;

