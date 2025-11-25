import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FooterAnimation from '../components/FooterAnimation';
import { formatPrice } from '../utils/price';
import SplitText from '../components/SplitText';

const CheckoutSuccessPage = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Get order from localStorage
    const orderData = localStorage.getItem('lastOrder');
    if (orderData) {
      setOrder(JSON.parse(orderData));
    }
  }, []);

  return (
    <FooterAnimation>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-12 py-10">
          <div className="bg-white rounded-2xl shadow p-8">
            <div className="text-center mb-8">
              <div className="text-green-500 text-5xl mb-4">✓</div>
              <SplitText
                text="Order Successful!"
                tag="h1"
                className="text-2xl font-bold text-obsidian mb-2"
                delay={40}
                duration={0.6}
                splitType="chars"
              />
              <p className="text-platinum-grey">
                Thank you for your order. Your purchase has been confirmed.
              </p>
            </div>

            {order && (
              <div className="border-t border-silk-silver pt-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-platinum-grey">Order Number:</span>
                  <span className="text-obsidian font-medium">{order.orderNumber}</span>
                </div>
                {order.customerInfo?.email && (
                  <div className="flex justify-between">
                    <span className="text-platinum-grey">Email:</span>
                    <span className="text-obsidian">{order.customerInfo.email}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-platinum-grey">Total:</span>
                  <span className="text-obsidian font-bold">{formatPrice(order.subtotal)}</span>
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Shipping Address:</strong><br />
                    {order.customerInfo?.firstName} {order.customerInfo?.lastName}<br />
                    {order.customerInfo?.address}<br />
                    {order.customerInfo?.city}, {order.customerInfo?.postalCode}<br />
                    {order.customerInfo?.country}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-silk-silver">
              <p className="text-sm text-platinum-grey mb-4">
                This is a demo order confirmation. In a production environment, you would receive a confirmation email with order details and tracking information.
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
