import React, { useState } from 'react';
import { ViewState, CartItem, MenuItem } from './types';
import { Navbar } from './components/Navbar';
import { Auth } from './components/Auth';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { About } from './components/About';
import { CustomerArea } from './components/CustomerArea';
import { Toast } from './components/Toast';
import { OrderSuccessModal } from './components/OrderSuccessModal';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('auth');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // UI States
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setView('menu');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('auth');
    setCartItems([]);
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  const addToCart = (item: MenuItem, quantity: number = 1, observation: string = '') => {
    setCartItems(prev => {
      const newItem: CartItem = {
        ...item,
        cartId: Math.random().toString(36).substr(2, 9),
        quantity,
        observation
      };
      return [...prev, newItem];
    });
    
    // Customize toast message based on quantity
    const itemLabel = quantity > 1 ? `${quantity}x ${item.name}` : item.name;
    showToast(`${itemLabel} adicionado ao carrinho!`, 'success');
  };

  const handleCheckout = () => {
    setShowOrderSuccess(true);
    setCartItems([]); // Clear cart
  };

  return (
    <div className="min-h-screen bg-flame-950 text-neutral-100 font-sans selection:bg-flame-500 selection:text-black">
      <Navbar 
        currentView={view} 
        setView={setView} 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout}
      />

      <main>
        {view === 'auth' && (
          <Auth onLogin={handleLogin} />
        )}

        {view === 'menu' && (
          <Menu onAddToCart={addToCart} />
        )}

        {view === 'profile' && (
          <CustomerArea />
        )}

        {view === 'about' && (
          <About />
        )}
      </main>

      {/* Global UI Elements */}
      {isLoggedIn && (
        <Cart 
          items={cartItems} 
          setItems={setCartItems} 
          onCheckout={handleCheckout} 
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      {showOrderSuccess && (
        <OrderSuccessModal onClose={() => setShowOrderSuccess(false)} />
      )}
    </div>
  );
};

export default App;