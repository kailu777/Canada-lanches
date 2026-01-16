import React from 'react';
import { ViewState } from '../types';
import { Flame, Home, User, Info, LogOut } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isLoggedIn, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-flame-900/90 backdrop-blur-md border-b border-flame-600/30 z-40 flex items-center justify-between px-4 sm:px-6 shadow-lg">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => isLoggedIn ? setView('menu') : setView('auth')}>
        <div className="p-2 bg-gradient-to-tr from-flame-600 to-flame-400 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]">
          <Flame className="text-white w-5 h-5" fill="white" />
        </div>
        <span className="text-xl font-bold tracking-wider text-white">CANADA<span className="text-flame-500">LANCHES</span></span>
      </div>

      {isLoggedIn && (
        <div className="flex items-center gap-2 sm:gap-6">
          <button 
            onClick={() => setView('menu')}
            className={`flex items-center gap-1 transition-colors p-2 rounded-lg ${currentView === 'menu' ? 'text-flame-500 bg-white/5' : 'text-gray-300 hover:text-white'}`}
          >
            <Home size={20} />
            <span className="hidden sm:inline font-medium">Cardápio</span>
          </button>
          
          <button 
            onClick={() => setView('profile')}
            className={`flex items-center gap-1 transition-colors p-2 rounded-lg ${currentView === 'profile' ? 'text-flame-500 bg-white/5' : 'text-gray-300 hover:text-white'}`}
          >
            <User size={20} />
            <span className="hidden sm:inline font-medium">Perfil</span>
          </button>

          <button 
            onClick={() => setView('about')}
            className={`flex items-center gap-1 transition-colors p-2 rounded-lg ${currentView === 'about' ? 'text-flame-500 bg-white/5' : 'text-gray-300 hover:text-white'}`}
          >
            <Info size={20} />
            <span className="hidden sm:inline font-medium">Sobre</span>
          </button>

          <div className="h-6 w-px bg-gray-700 hidden sm:block"></div>

          <button 
            onClick={onLogout}
            className="flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
          >
            <LogOut size={20} />
            <span className="hidden sm:inline font-medium">Sair</span>
          </button>
        </div>
      )}
    </nav>
  );
};