import React from 'react';
import { Check, ShoppingBag } from 'lucide-react';

interface OrderSuccessModalProps {
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="bg-flame-950 border border-flame-500/30 rounded-3xl p-8 max-w-sm w-full relative z-10 shadow-[0_0_50px_rgba(245,158,11,0.2)] text-center animate-pulse-fast-once">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
          <Check size={40} className="text-white" strokeWidth={3} />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">Pedido Recebido!</h2>
        <p className="text-gray-400 mb-8">
          A cozinha já está aquecendo a chapa. Seu pedido chegará em chamas em breve!
        </p>
        
        <button 
          onClick={onClose}
          className="w-full bg-flame-500 hover:bg-flame-400 text-black font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <ShoppingBag size={20} />
          Pedir Mais
        </button>
      </div>
    </div>
  );
};