import React from 'react';
import { useCart } from '../context/CartContext';
import Image from './Image';
import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../utils/price';

const CartDrawer = () => {
  const { items, removeItem, updateQty, subtotal, isOpen, close } = useCart();
  const navigate = useNavigate();

  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={close}
      />

      {/* Drawer */}
      <aside
        className={`absolute right-4 top-4 bottom-4 w-[92%] sm:w-[420px] bg-pearl-white shadow-3xl border border-silk-silver rounded-3xl translate-x-full transition-transform duration-300 ${
          isOpen ? '!translate-x-0' : ''
        }`}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-silk-silver/40 flex items-center justify-between rounded-t-3xl">
          <div className="text-obsidian font-medium">Cart ({items.length})</div>
          <button onClick={close} className="w-8 h-8 grid place-items-center rounded-full hover:bg-silk-silver/60">
            ×
          </button>
        </div>

        {/* Items */}
        <div className="px-5 py-4 space-y-4 overflow-auto max-h-[calc(100vh-220px)]">
          {items.length === 0 && (
            <div className="text-platinum-grey text-sm">Your cart is empty.</div>
          )}
          {items.map((item) => (
            <div key={item.key} className="flex items-start gap-3">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-white border border-silk-silver/60">
                <Image src={item.image} alt={item.title} className="w-full h-full object-cover" lazy={false} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-obsidian font-medium">{item.title}</div>
                    {item.size && <div className="text-xs text-platinum-grey mt-1">Size: {item.size}</div>}
                  </div>
                  <button onClick={() => removeItem(item.key)} className="text-platinum-grey hover:text-rose-luxe">×</button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.key, item.quantity - 1)}
                      className="w-7 h-7 rounded bg-silk-silver/50 text-obsidian"
                    >
                      –
                    </button>
                    <span className="w-6 text-center text-obsidian">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.key, item.quantity + 1)}
                      className="w-7 h-7 rounded bg-silk-silver/50 text-obsidian"
                    >
                      +
                    </button>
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
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-silk-silver/60 bg-silk-silver/30 rounded-b-3xl">
          <div className="flex items-center justify-between text-obsidian mb-3">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <button
            onClick={() => {
              close();
              navigate('/checkout');
            }}
            className="w-full py-3 px-6 rounded-full bg-obsidian hover:bg-rose-luxe text-pearl-white font-medium transition-all duration-300"
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
};

export default CartDrawer;


