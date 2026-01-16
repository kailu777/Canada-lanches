import React, { useState } from 'react';
import { MenuItem } from '../types';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

interface ProductModalProps {
  item: MenuItem;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, observation: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ item, isOpen, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState('');

  if (!isOpen) return null;

  const total = item.price * quantity;

  const handleAdd = () => {
    onAddToCart(item, quantity, observation);
    onClose();
    // Reset state after closing
    setQuantity(1);
    setObservation('');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="bg-flame-950 border-t sm:border border-flame-500/30 rounded-t-3xl sm:rounded-3xl w-full max-w-lg relative z-10 overflow-hidden shadow-2xl animate-fade-in-up flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-20 bg-black/40 hover:bg-black/60 backdrop-blur text-white p-2 rounded-full transition-colors">
          <X size={20} />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 no-scrollbar">
          {/* Image */}
          <div className="h-64 sm:h-72 w-full relative shrink-0">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-flame-950 via-transparent to-transparent"></div>
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 -mt-10 relative bg-gradient-to-t from-flame-950 to-transparent pt-12">
            <div className="flex justify-between items-start mb-2">
               <h2 className="text-3xl font-bold text-white leading-tight">{item.name}</h2>
            </div>
            
            <p className="text-gray-300 text-base leading-relaxed mb-6 font-light">{item.description}</p>

            <div className="w-full h-px bg-flame-900/50 mb-6"></div>

            {/* Observation */}
            <div className="mb-20">
              <label className="flex items-center gap-2 text-flame-500 text-sm font-bold uppercase mb-3">
                <span className="w-1 h-4 bg-flame-500 rounded-full"></span>
                Alguma observação?
              </label>
              <textarea 
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                placeholder="Ex: Tirar cebola, maionese à parte, cortar ao meio..."
                className="w-full bg-black/40 border border-flame-800/50 rounded-xl p-4 text-white text-sm focus:border-flame-500 focus:outline-none resize-none h-24 placeholder-gray-600 transition-colors"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="p-4 sm:p-6 bg-flame-900/95 backdrop-blur border-t border-flame-800 absolute bottom-0 w-full">
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-black/40 rounded-xl border border-flame-800">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                className="p-3.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-l-xl transition-colors disabled:opacity-50"
                disabled={quantity <= 1}
              >
                <Minus size={20} />
              </button>
              <span className="font-bold text-white w-10 text-center text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)} 
                className="p-3.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-r-xl transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>

            <button 
              onClick={handleAdd}
              className="flex-1 bg-flame-500 hover:bg-flame-400 text-black font-extrabold py-4 rounded-xl transition-all shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-95 flex items-center justify-between px-6"
            >
              <span>Adicionar</span>
              <span className="text-sm bg-black/10 px-2 py-1 rounded">R$ {total.toFixed(2)}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};