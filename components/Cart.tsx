import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Trash2, Edit3, Plus, Minus, ChevronRight } from 'lucide-react';
import { CartItem } from '../types';
import { DELIVERY_FEE } from '../constants';

interface CartProps {
  items: CartItem[];
  setItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ items, setItems, onCheckout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger animation when items are added
  useEffect(() => {
    if (items.length > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [items.length]);

  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalWithDelivery = total + (items.length > 0 ? DELIVERY_FEE : 0);

  const updateQuantity = (cartId: string, delta: number) => {
    setItems(prev => prev.map(item => {
      if (item.cartId === cartId) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (cartId: string) => {
    setItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateObservation = (cartId: string, obs: string) => {
    setItems(prev => prev.map(item => {
      if (item.cartId === cartId) return { ...item, observation: obs };
      return item;
    }));
  };

  const handleCheckout = () => {
    onCheckout();
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-flame-500 text-black p-3 sm:p-4 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:scale-110 hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] transition-all duration-300 group ${isAnimating ? 'scale-125 bg-white' : ''}`}
        aria-label="Ver Carrinho"
      >
        <div className="relative">
          <ShoppingBag size={24} className="sm:w-7 sm:h-7 group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
          {items.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] sm:text-xs font-bold w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full border-2 border-black animate-bounce">
              {items.length}
            </span>
          )}
        </div>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-over Cart */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-[400px] bg-flame-950 border-l border-flame-800 z-50 transform transition-transform duration-300 shadow-2xl flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-flame-800 flex justify-between items-center bg-flame-900 shadow-md">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <ShoppingBag className="text-flame-500" />
            Seu Pedido
          </h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-60">
              <ShoppingBag size={64} strokeWidth={1} className="mb-4 text-flame-900" />
              <p className="text-lg font-medium">Fome de quê?</p>
              <p className="text-sm">Seu carrinho está vazio</p>
              <button 
                onClick={() => setIsOpen(false)}
                className="mt-6 px-6 py-2 bg-flame-900 rounded-full text-flame-500 text-sm font-bold hover:bg-flame-800 transition-colors"
              >
                Ver Cardápio
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.cartId} className="bg-flame-900/40 rounded-xl p-3 border border-flame-800/50 hover:border-flame-600 transition-colors shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-white leading-tight text-base">{item.name}</h4>
                    <p className="text-flame-500 font-bold text-sm mt-1">R$ {item.price.toFixed(2)}</p>
                  </div>
                  <button onClick={() => removeItem(item.cartId)} className="text-gray-500 hover:text-red-500 ml-2 p-1.5 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Observation Input */}
                <div className="mb-3 relative group">
                  <Edit3 size={12} className="absolute left-2.5 top-2.5 text-gray-500 group-focus-within:text-flame-500 transition-colors" />
                  <input 
                    type="text" 
                    value={item.observation}
                    onChange={(e) => updateObservation(item.cartId, e.target.value)}
                    placeholder="Observação (ex: tirar cebola)"
                    className="w-full bg-black/40 border border-gray-800 rounded-lg px-2 py-2 pl-8 text-xs text-gray-300 focus:border-flame-500 focus:outline-none transition-colors"
                  />
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between bg-black/30 rounded-lg p-1 border border-white/5">
                  <button onClick={() => updateQuantity(item.cartId, -1)} className="p-1.5 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-bold w-8 text-center text-white">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartId, 1)} className="p-1.5 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        <div className="p-5 border-t border-flame-800 bg-flame-900 safe-area-pb shadow-[0_-5px_20px_rgba(0,0,0,0.3)] z-10">
          <div className="space-y-3 mb-6 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Taxa de Entrega</span>
              <span>R$ {items.length > 0 ? DELIVERY_FEE.toFixed(2) : '0.00'}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-white pt-3 border-t border-gray-700/50">
              <span>Total</span>
              <span className="text-flame-500">R$ {totalWithDelivery.toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            disabled={items.length === 0}
            onClick={handleCheckout}
            className="w-full bg-flame-500 hover:bg-flame-400 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed text-black font-extrabold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 group"
          >
            Finalizar Pedido
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </>
  );
};