import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category, MenuItem } from '../types';
import { Plus, Search, Star, Sandwich, CupSoda, Utensils, X, ChefHat } from 'lucide-react';
import { ProductModal } from './ProductModal';

interface MenuProps {
  onAddToCart: (item: MenuItem, quantity: number, observation: string) => void;
}

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('lanches');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories: { id: Category; label: string; icon: React.ElementType }[] = [
    { id: 'lanches', label: 'Lanches', icon: Sandwich },
    { id: 'refrigerantes', label: 'Bebidas', icon: CupSoda },
    { id: 'batatas', label: 'Batata Recheada', icon: Utensils },
  ];

  // Update search state
  useEffect(() => {
    setIsSearching(searchTerm.length > 0);
  }, [searchTerm]);

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (isSearching) {
      return matchesSearch;
    }
    return item.category === activeCategory;
  });

  return (
    <div className="min-h-screen pb-24 bg-flame-950">
      {/* Hero Section */}
      <div className="relative pt-28 pb-12 px-4 bg-flame-900/20 border-b border-flame-800/30 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-96 h-96 bg-flame-500 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-flame-500/10 border border-flame-500/20 text-flame-500 text-xs font-bold uppercase tracking-wider mb-4 animate-fade-in">
               <ChefHat size={14} /> Desde 2024
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight drop-shadow-xl">
              CARDÁPIO <span className="text-transparent bg-clip-text bg-gradient-to-r from-flame-500 to-yellow-300">CANADA</span>
            </h1>
            <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Explore nossos lanches artesanais, porções generosas e bebidas geladas. Clique nos itens para personalizar seu pedido.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-8 relative z-10">
        
        {/* Sticky Control Bar */}
        <div className="sticky top-20 z-30 bg-flame-950/90 backdrop-blur-xl border border-flame-800/50 shadow-2xl rounded-2xl p-4 mb-8 transition-all">
          <div className="flex flex-col gap-4">
            
            {/* Search Bar */}
            <div className="relative w-full group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-flame-500 transition-colors">
                <Search size={20} />
              </div>
              <input 
                type="text" 
                placeholder="Busque por lanches, ingredientes..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/40 border border-gray-700 rounded-xl py-3.5 pl-12 pr-10 text-white placeholder-gray-500 focus:outline-none focus:border-flame-500 focus:ring-1 focus:ring-flame-500 transition-all text-base shadow-inner"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Categories */}
            {!isSearching && (
              <div className="flex overflow-x-auto pb-1 gap-2 md:gap-4 no-scrollbar md:justify-center">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`
                        relative flex items-center gap-2 px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all duration-300 flex-shrink-0 border
                        ${isActive 
                          ? 'bg-flame-500 text-black border-flame-400 shadow-[0_0_15px_rgba(245,158,11,0.3)] scale-[1.02]' 
                          : 'bg-flame-900/30 text-gray-400 border-transparent hover:bg-flame-900/60 hover:text-white hover:border-flame-800'
                        }
                      `}
                    >
                      <Icon size={18} className={isActive ? 'text-black' : 'text-flame-500'} />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
            
            {isSearching && (
              <div className="text-center pb-1 animate-fade-in">
                <p className="text-flame-500 text-sm font-bold">
                  Encontramos {filteredItems.length} resultados para <span className="text-white">"{searchTerm}"</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setSelectedItem(item)}
                className="bg-flame-900/20 backdrop-blur-sm border border-flame-800/30 rounded-2xl overflow-hidden hover:border-flame-500/50 transition-all duration-300 hover:shadow-[0_10px_30px_-10px_rgba(245,158,11,0.15)] group flex flex-col hover:-translate-y-1 cursor-pointer"
              >
                {/* Image Container */}
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-flame-950 via-transparent to-transparent opacity-80"></div>
                  
                  {/* Category Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide">
                      {categories.find(c => c.id === item.category)?.label}
                    </span>
                  </div>

                  {/* Price Tag (Floating) */}
                  <div className="absolute bottom-3 right-3 bg-flame-500 text-black font-extrabold px-3 py-1 rounded-lg shadow-lg">
                    R$ {item.price.toFixed(2)}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-5 flex-1 flex flex-col relative">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-flame-400 transition-colors leading-tight">{item.name}</h3>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-6 flex-1 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  
                  <button 
                    className="w-full bg-flame-900 hover:bg-flame-500 hover:text-black text-flame-500 border border-flame-500/30 font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  >
                    <Plus size={18} strokeWidth={3} />
                    Personalizar e Adicionar
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="inline-block p-6 rounded-full bg-flame-900/30 border border-flame-800/50 mb-6 animate-pulse">
                <Search size={48} className="text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Ops! Fome de que?</h3>
              <p className="text-gray-400 mb-6">Não encontramos nada com "{searchTerm}". Tente outra busca!</p>
              <button 
                onClick={() => setSearchTerm('')} 
                className="text-flame-500 font-bold hover:text-white transition-colors underline decoration-2 underline-offset-4"
              >
                Ver cardápio completo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Details Modal */}
      {selectedItem && (
        <ProductModal 
          item={selectedItem} 
          isOpen={!!selectedItem} 
          onClose={() => setSelectedItem(null)} 
          onAddToCart={onAddToCart} 
        />
      )}
    </div>
  );
};