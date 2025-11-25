import React from 'react';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import SplitText from '../components/SplitText';

const PrivacyPolicyPage = () => {
  return (
    <FooterAnimation>
      <Navbar />
      <section className="w-full bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16">
          <SplitText
            text="Returns & Refunds Policy"
            tag="h1"
            className="text-3xl sm:text-5xl md:text-6xl font-heading text-obsidian text-center mb-4"
            delay={60}
            duration={0.7}
            splitType="chars"
          />
          <div className="text-center mb-10">
            <SplitText
              text="We hope you adore every Glow & Co purchase! But if something isn't quite right, we're here to help."
              tag="p"
              className="text-platinum-grey max-w-2xl mx-auto text-lg"
              delay={20}
              duration={0.6}
              splitType="words"
            />
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/60 p-5 sm:p-6 md:p-10 space-y-8">
            {/* Introduction */}
            <div className="space-y-4">
              <p className="text-obsidian leading-relaxed">
                You may return items in their original, unused and sealed condition, with proof of purchase, within 14 business days of delivery for a refund. (See the guidelines)
              </p>
              <p className="text-obsidian leading-relaxed">
                Glow & Co only accepts returns for products purchased directly from www.glowandcoe.com only.
              </p>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-silk-silver to-transparent"></div>

            {/* General Return Guidelines */}
            <div className="space-y-4">
              <h2 className="text-2xl font-heading font-semibold text-obsidian flex items-center gap-2">
                <span className="text-rose-luxe">✅</span>
                General Return Guidelines
              </h2>
              <ul className="space-y-3 text-obsidian leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>You must contact the customer care team immediately at <a href="mailto:customercare@glowandcoe.com" className="text-rose-luxe hover:underline">customercare@glowandcoe.com</a> and return the product within 14 days of receipt.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>Glow and Coe will refund or replace only if the item is faulty, damaged, unsafe, or not as described, you are entitled to a refund. Products damaged or defaced by the customer will not be accepted.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>We're unable to accept products that appear used, opened, tested, or tampered with, unless the item is faulty or defective, as skincare must remain hygienic and safe.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>Regrettably, as skin care items are hygiene – sensitive, we do not accept returns for change of your mind.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span><strong>Please Note</strong> – Delivery fees are non-refundable (unless your product is faulty)</span>
                </li>
              </ul>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-silk-silver to-transparent"></div>

            {/* Returns Process */}
            <div className="space-y-4">
              <h2 className="text-2xl font-heading font-semibold text-obsidian flex items-center gap-2">
                <span className="text-rose-luxe">🔄</span>
                Returns Process
              </h2>
              <p className="text-obsidian leading-relaxed">
                If you believe your item is faulty or damaged, please contact our Customer Care Team at:
              </p>
              <div className="bg-rose-luxe/5 rounded-xl p-4 border border-rose-luxe/20">
                <a href="mailto:customercare@glowandcoe.com" className="text-rose-luxe hover:underline font-medium flex items-center gap-2">
                  <span className="text-rose-luxe">📧</span>
                  customercare@glowandcoe.com
                </a>
              </div>
              <p className="text-obsidian leading-relaxed font-medium mt-4">Include:</p>
              <ul className="space-y-2 text-obsidian leading-relaxed ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>Your full name</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>Order/invoice number</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>Product name</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-luxe mt-1">•</span>
                  <span>A brief description of the issue</span>
                </li>
              </ul>
              <p className="text-obsidian leading-relaxed mt-4">
                If requested, please securely return the item in its original packaging.
              </p>
              <p className="text-obsidian leading-relaxed">
                Refunds or replacements will be processed within 14 business days of receiving the returned item.
              </p>
              <p className="text-obsidian leading-relaxed">
                If the item is assessed and found not faulty or damaged, return postage fees will apply.
              </p>
              <p className="text-obsidian leading-relaxed font-medium text-rose-luxe">
                Failure to meet the above return conditions may result in a refund being declined.
              </p>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-silk-silver to-transparent"></div>

            {/* Return Address */}
            <div className="space-y-4">
              <h2 className="text-2xl font-heading font-semibold text-obsidian flex items-center gap-2">
                <span className="text-rose-luxe">📦</span>
                Return Address
              </h2>
              <div className="bg-silk-silver/20 rounded-xl p-5 border border-silk-silver/40">
                <p className="text-obsidian font-medium mb-2">Customer Returns</p>
                <p className="text-obsidian leading-relaxed">
                  54 Grande Belmond Avenue<br />
                  Clyde, VIC<br />
                  Australia
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-8 text-platinum-grey">
            <p>For any questions, please contact us at <a href="mailto:customercare@glowandcoe.com" className="text-rose-luxe hover:underline">customercare@glowandcoe.com</a></p>
          </div>
        </div>
      </section>
    </FooterAnimation>
  );
};

export default PrivacyPolicyPage;

