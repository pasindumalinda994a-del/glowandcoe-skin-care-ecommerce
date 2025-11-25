import React, { useState } from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

// Custom Pinterest SVG Icon
const PinterestIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.75 8.2 6.64 9.72-.09-.84-.17-2.13.03-3.05.18-.78 1.17-4.97 1.17-4.97s-.3-.6-.3-1.48c0-1.38.8-2.41 1.8-2.41.85 0 1.26.64 1.26 1.4 0 .85-.54 2.12-.82 3.3-.23.98.49 1.78 1.46 1.78 1.75 0 3.1-1.85 3.1-4.52 0-2.36-1.7-4.01-4.12-4.01-2.81 0-4.46 2.11-4.46 4.29 0 .84.32 1.74.73 2.28.08.1.09.19.07.29-.07.3-.24.94-.27 1.07-.04.18-.14.22-.33.13-1.24-.58-2.02-2.4-2.02-3.86 0-3.15 2.29-6.05 6.6-6.05 3.47 0 6.16 2.47 6.16 5.77 0 3.45-2.17 6.22-5.19 6.22-1.01 0-1.97-.53-2.3-1.23l-.63 2.4c-.23.9-.85 2.02-1.27 2.7.96.3 1.97.45 3.01.45 5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
  </svg>
);

const Column = ({ title, links }) => (
  <div className="space-y-3 text-center sm:text-left">
    <h3 className="text-pearl-white font-heading text-lg sm:text-xl font-semibold tracking-wide relative inline-block">
      {title}
      <div className="absolute -bottom-1 left-0 w-12 h-[2px] bg-gradient-to-r from-rose-luxe to-transparent"></div>
    </h3>
    <ul className="space-y-3">
      {links.map((item) => (
        <li key={item.label}>
          {item.external ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-pearl-white/70 hover:text-pearl-white transition-all duration-500 text-sm font-light tracking-wide inline-flex items-center gap-2"
            >
              <span className="w-0 h-[1px] bg-rose-luxe group-hover:w-4 transition-all duration-500"></span>
              <span className="group-hover:translate-x-1 transform transition-transform duration-500">
                {item.label}
              </span>
            </a>
          ) : (
            <Link
              to={item.href}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group text-pearl-white/70 hover:text-pearl-white transition-all duration-500 text-sm font-light tracking-wide inline-flex items-center gap-2"
            >
              <span className="w-0 h-[1px] bg-rose-luxe group-hover:w-4 transition-all duration-500"></span>
              <span className="group-hover:translate-x-1 transform transition-transform duration-500">
                {item.label}
              </span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ label, href, children, hoverColorClass = 'hover:text-pearl-white', hoverBorderClass = 'hover:border-rose-luxe' }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
    className={`group relative h-11 w-11 inline-flex items-center justify-center rounded-full border border-silk-silver/20 text-pearl-white/70 ${hoverColorClass} ${hoverBorderClass} transition-all duration-500 hover:scale-110 hover:shadow-[0_0_24px_rgba(218,67,127,0.35)] overflow-hidden backdrop-blur-sm`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-rose-luxe/0 to-rose-luxe/0 group-hover:from-rose-luxe/20 group-hover:to-rose-luxe/5 transition-all duration-500"></div>
    <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)' }}
    />
    <span className="relative">
      {children}
    </span>
  </a>
);

const PayBadge = ({ label }) => (
  <span className="group relative px-3 py-1.5 rounded-lg text-xs font-light bg-pearl-white/5 text-pearl-white/80 border border-silk-silver/20 hover:bg-pearl-white/10 hover:border-rose-luxe/50 hover:text-pearl-white transition-all duration-500 cursor-default overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-rose-luxe/0 via-rose-luxe/10 to-rose-luxe/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <span className="relative">{label}</span>
  </span>
);

const NewsletterForm = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    setIsSubscribed(true);
    setEmail('');

    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <h4 className="text-pearl-white font-heading text-xl sm:text-2xl font-semibold tracking-wide">
          Join Our Newsletter
        </h4>
        <p className="text-pearl-white/60 text-sm font-light leading-relaxed max-w-md">
          Be the first to discover new collections, exclusive offers, and expert beauty insights.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1 group">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-xl bg-pearl-white/5 text-pearl-white placeholder:text-pearl-white/40 border border-silk-silver/20 focus:outline-none focus:border-rose-luxe focus:bg-pearl-white/10 transition-all duration-500 text-sm font-light backdrop-blur-sm"
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-luxe/0 via-rose-luxe/5 to-rose-luxe/0 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="relative px-6 py-3 rounded-xl bg-gradient-to-r from-rose-luxe to-rose-luxe/90 text-pearl-white font-light tracking-wide hover:shadow-[0_0_30px_rgba(218,67,127,0.4)] transition-all duration-500 disabled:opacity-50 text-sm overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pearl-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <span className="relative">{isLoading ? 'Subscribing...' : 'Subscribe'}</span>
        </button>
      </form>
      {isSubscribed && (
        <div className="flex items-center gap-2 text-rose-luxe text-sm font-light animate-fade-in">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-luxe animate-pulse"></span>
          Welcome to Valcena Paris. Check your inbox!
        </div>
      )}
    </div>
  );
};

const Footer = () => (
  <footer className="w-full bg-obsidian flex flex-col relative overflow-hidden">
    {/* Decorative gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian to-obsidian/95 pointer-events-none"></div>
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-luxe/30 to-transparent"></div>
    
    {/* Main Footer Content */}
    <div className="flex-1 flex items-center relative z-10">
      <div className="w-full mx-auto max-w-[1400px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-28 2xl:px-32 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-3 text-center sm:text-left">
              <img
                src={'/Artboard 1 copy 4.png'}
                alt="Glow and Coe"
                className="h-12 sm:h-16 md:h-24 w-auto object-contain mx-auto sm:mx-0"
                decoding="async"
                fetchpriority="high"
                loading="eager"
              />
              <span className="block font-heading text-xl sm:text-3xl tracking-tight text-pearl-white mx-auto sm:mx-0">Glow &amp; Coe</span>
              <p className="text-pearl-white/70 leading-relaxed text-xs sm:text-sm font-light max-w-md mx-auto sm:mx-0">
                The official home of Valcena Paris in Australia. French natural skincare powered by Rose Damascena oil—luxury care tailored to your skin.
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-3 text-center sm:text-left">
              <h4 className="text-pearl-white/90 font-subheading text-xs sm:text-sm italic tracking-wide">Connect With Us</h4>
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <SocialIcon label="Instagram" href="#" hoverColorClass="hover:text-[#E1306C]" hoverBorderClass="hover:border-[#E1306C]/70">
                  <Instagram className="w-5 h-5" strokeWidth={1.75} />
                </SocialIcon>
                <SocialIcon label="Facebook" href="#" hoverColorClass="hover:text-[#1877F2]" hoverBorderClass="hover:border-[#1877F2]/70">
                  <Facebook className="w-5 h-5" strokeWidth={1.75} />
                </SocialIcon>
                <SocialIcon label="Pinterest" href="#" hoverColorClass="hover:text-[#E60023]" hoverBorderClass="hover:border-[#E60023]/70">
                  <PinterestIcon className="w-5 h-5" />
                </SocialIcon>
                <SocialIcon label="YouTube" href="#" hoverColorClass="hover:text-[#FF0000]" hoverBorderClass="hover:border-[#FF0000]/70">
                  <Youtube className="w-5 h-5" strokeWidth={1.75} />
                </SocialIcon>
              </div>
            </div>

          </div>

          {/* Links Section */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 text-center sm:text-left">
            <Column
              title="Shop"
              links={[
                { label: 'Shop Overview', href: '/shop' },
                { label: 'All Products', href: '/all-products' },
                { label: 'Purite', href: '/collection/purite' },
                { label: 'Hydra', href: '/collection/hydra' },
                { label: 'Nutri', href: '/collection/nutri' },
                { label: 'Anti Age', href: '/collection/anti-age' },
              ]}
            />
            <Column
              title="Pages"
              links={[
                { label: 'Home', href: '/' },
                { label: 'Shop', href: '/shop' },
                { label: 'Contact', href: '/contact' },
              ]}
            />
            <Column
              title="Support"
              links={[
                { label: 'Contact Us', href: '/contact' },
                { label: 'Returns & Refunds', href: '/privacy-policy' },
                { label: 'Checkout', href: '/checkout' },
              ]}
            />
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="relative z-10 border-t border-silk-silver/10 bg-obsidian/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-28 2xl:px-32 py-5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 flex-wrap">
          <div className="flex flex-col lg:flex-row items-center gap-3 text-center lg:text-left">
            <p className="text-pearl-white/50 text-xs font-light tracking-wide">
              © {new Date().getFullYear()} Valcena Paris. All rights reserved.
            </p>
            <div className="flex items-center gap-3 text-xs text-pearl-white/50 font-light">
              <Link to="/" className="hover:text-rose-luxe transition-colors duration-500 relative group">
                <span>Home</span>
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-luxe group-hover:w-full transition-all duration-500"></span>
              </Link>
              <span className="text-pearl-white/30">•</span>
              <Link to="/shop" className="hover:text-rose-luxe transition-colors duration-500 relative group">
                <span>Shop</span>
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-luxe group-hover:w-full transition-all duration-500"></span>
              </Link>
              <span className="text-pearl-white/30">•</span>
              <Link to="/contact" className="hover:text-rose-luxe transition-colors duration-500 relative group">
                <span>Contact</span>
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-luxe group-hover:w-full transition-all duration-500"></span>
              </Link>
              <span className="text-pearl-white/30">•</span>
              <Link to="/privacy-policy" className="hover:text-rose-luxe transition-colors duration-500 relative group">
                <span>Returns & Refunds</span>
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-luxe group-hover:w-full transition-all duration-500"></span>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-pearl-white/50 font-light">
            <span className="flex items-center gap-1.5">
              Made with <span className="text-rose-luxe text-sm">❤️</span> in Australia
            </span>
            <span className="text-pearl-white/30 hidden sm:inline">•</span>
            <span className="hidden sm:inline">Powered by French Beauty</span>
          </div>
        </div>
      </div>
    </div>

    <style>{`
      @keyframes fade-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .animate-fade-in {
        animation: fade-in 0.5s ease-out forwards;
      }
    `}</style>
  </footer>
);

export default Footer;
