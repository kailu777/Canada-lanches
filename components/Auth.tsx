import React, { useState } from 'react';
import { User, Lock, Mail, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20 pb-10 px-4">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-flame-600 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-orange-600 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="z-10 w-full max-w-md">
        {/* Top Image */}
        <div className="w-full h-40 sm:h-48 rounded-t-2xl overflow-hidden relative shadow-2xl mb-[-20px] z-20 mx-auto max-w-[95%] border-2 border-flame-500/30">
          <img 
            src="https://images.unsplash.com/photo-1550547660-d94952566c0b?auto=format&fit=crop&w=600&q=80" 
            alt="Burger Lanchonete" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-flame-950 to-transparent"></div>
          <h2 className="absolute bottom-4 left-0 right-0 text-center text-xl sm:text-2xl font-bold text-white drop-shadow-md">
            Bem-vindo ao <span className="text-flame-500">CanadaLanches</span>
          </h2>
        </div>

        {/* Form Container with Glow Animation */}
        <div className="bg-flame-950/80 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl border border-flame-500/20 relative animate-glow">
            
          <h3 className="text-3xl font-bold text-center mb-6 sm:mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {isLogin ? 'Login' : 'Cadastro'}
          </h3>

          <div className="space-y-4">
            {!isLogin && (
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-flame-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Nome completo" 
                  className="w-full bg-flame-900/50 border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-flame-500 focus:ring-1 focus:ring-flame-500 transition-all text-sm sm:text-base"
                />
              </div>
            )}

            <div className="relative group">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-flame-500 transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="w-full bg-flame-900/50 border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-flame-500 focus:ring-1 focus:ring-flame-500 transition-all text-sm sm:text-base"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-flame-500 transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="Sua senha" 
                className="w-full bg-flame-900/50 border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-flame-500 focus:ring-1 focus:ring-flame-500 transition-all text-sm sm:text-base"
              />
            </div>

            <button 
              onClick={onLogin}
              className="w-full bg-gradient-to-r from-flame-600 to-flame-500 hover:from-flame-500 hover:to-flame-400 text-black font-bold py-3 rounded-xl shadow-lg transform transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 mt-4"
            >
              {isLogin ? 'Entrar' : 'Cadastrar-se'}
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              {isLogin ? 'Não tem conta?' : 'Já possui conta?'}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-flame-500 hover:text-flame-400 font-semibold underline decoration-transparent hover:decoration-flame-400 transition-all"
              >
                {isLogin ? 'Crie agora' : 'Faça login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};