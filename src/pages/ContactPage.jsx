import React, { useState } from 'react';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import SplitText from '../components/SplitText';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <FooterAnimation>
      <Navbar />
      <section className="w-full bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16">
          <SplitText
            text="Contact"
            tag="h1"
            className="text-3xl sm:text-5xl md:text-6xl font-subheading italic text-obsidian text-center mb-4"
            delay={60}
            duration={0.7}
            splitType="chars"
          />
          <div className="text-center mb-10">
            <SplitText
              text="Whether you have a question about your order, need skincare advice, or just want to say hello."
              tag="p"
              className="text-platinum-grey max-w-2xl mx-auto"
              delay={20}
              duration={0.6}
              splitType="words"
            />
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/60 p-5 sm:p-6 md:p-10">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-platinum-grey mb-2">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-lg bg-silk-silver/30 border border-silk-silver px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-luxe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-platinum-grey mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@framer.com"
                    className="w-full rounded-lg bg-silk-silver/30 border border-silk-silver px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-luxe"
                    required
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-platinum-grey mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={8}
                  placeholder="How can we help?"
                  className="w-full rounded-lg bg-silk-silver/30 border border-silk-silver px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-luxe"
                  required
                />
              </div>

              <div className="mt-8">
                <button
                  type="submit"
                  className="w-full md:w-auto px-6 py-3 rounded-full bg-obsidian hover:bg-rose-luxe text-pearl-white font-medium transition-all duration-300"
                >
                  Submit Message
                </button>
                {submitted && (
                  <span className="ml-4 text-golden-serum">Thanks! We'll get back to you soon.</span>
                )}
              </div>
            </form>
          </div>

          <div className="text-center mt-6 text-platinum-grey">
            <span className="mr-2">Have Questions? See the</span>
            <a href="#" className="underline hover:text-rose-luxe">FAQ</a>
          </div>
        </div>
      </section>
    </FooterAnimation>
  );
};

export default ContactPage;


