import React, { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-20 right-4 z-[60] animate-bounce-in">
      <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md border ${
        type === 'success' 
          ? 'bg-flame-900/90 border-flame-500 text-white' 
          : 'bg-red-900/90 border-red-500 text-white'
      }`}>
        {type === 'success' ? <CheckCircle className="text-flame-500" /> : <XCircle className="text-red-500" />}
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
};