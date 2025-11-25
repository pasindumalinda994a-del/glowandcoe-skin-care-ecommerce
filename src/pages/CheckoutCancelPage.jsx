import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FooterAnimation from '../components/FooterAnimation';
import SplitText from '../components/SplitText';

const CheckoutCancelPage = () => {
  const navigate = useNavigate();

  return (
    <FooterAnimation>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-12 py-10">
          <div className="bg-white rounded-2xl shadow p-8 text-center">
            <div className="text-yellow-500 text-5xl mb-4">⚠</div>
            <SplitText
              text="Order Cancelled"
              tag="h1"
              className="text-2xl font-bold text-obsidian mb-4"
              delay={40}
              duration={0.6}
              splitType="chars"
            />
            <p className="text-platinum-grey mb-8">
              Your order was cancelled. Your items are still in your cart if you'd like to complete your purchase.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate('/checkout')}
                className="px-6 py-2 bg-obsidian text-pearl-white rounded-lg hover:bg-obsidian/90 transition"
              >
                Return to Checkout
              </button>
              <button
                onClick={() => navigate('/shop')}
                className="px-6 py-2 border border-obsidian text-obsidian rounded-lg hover:bg-obsidian/5 transition"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </FooterAnimation>
  );
};

export default CheckoutCancelPage;
