import React, { useState } from 'react';
import { 
  User, MapPin, Clock, CreditCard, Settings, Package, Star, 
  ChevronRight, Edit2, Plus, Flame, Gift, History, 
  Zap, Share2, Lock, Unlock, Ticket, Check, Copy
} from 'lucide-react';
import { UserProfile } from '../types';

// Mock Data for the simulation
const MOCK_USER: UserProfile = {
  name: 'João da Silva',
  email: 'joao.silva@exemplo.com',
  phone: '(11) 99999-8888',
  points: 840,
  addresses: [
    { id: '1', label: 'Casa', street: 'Rua das Flores', number: '123', neighborhood: 'Jardim Primavera', isDefault: true },
    { id: '2', label: 'Trabalho', street: 'Av. Paulista', number: '1000', complement: 'Sala 402', neighborhood: 'Bela Vista', isDefault: false },
  ],
  orders: [
    { id: '#CL-9021', date: '20/10/2023', status: 'delivered', total: 54.90, items: ['Mega Flame Burger', 'Coca-Cola'] },
    { id: '#CL-9102', date: '15/10/2023', status: 'delivered', total: 82.50, items: ['2x Chicken Crispy', 'Batata Cheddar'] },
    { id: '#CL-9255', date: '01/10/2023', status: 'cancelled', total: 32.90, items: ['Classic Salad'] },
  ]
};

const TIERS = [
  { 
    id: 1, 
    name: 'Iniciante da Grelha', 
    minPoints: 0, 
    color: 'from-gray-700 to-gray-600',
    benefits: ['Acúmulo de pontos (1pt por R$1)', 'Ofertas semanais'] 
  },
  { 
    id: 2, 
    name: 'Mestre da Brasa', 
    minPoints: 500, 
    color: 'from-flame-600 to-flame-400',
    benefits: ['Pontos em dobro às Terças', 'Frete Grátis acima de R$60', 'Presente de Aniversário'] 
  },
  { 
    id: 3, 
    name: 'Lenda Viva', 
    minPoints: 1500, 
    color: 'from-yellow-300 to-yellow-500',
    benefits: ['Frete Grátis Ilimitado', 'Atendimento VIP', 'Acesso a Itens Secretos', 'Cashback de 5%'] 
  }
];

const COUPONS = [
  { id: 'C1', code: 'CANADA10', discount: '10% OFF', description: 'Válido para todo o cardápio', validUntil: '30/11', status: 'active' },
  { id: 'C2', code: 'ENTREGAFREE', discount: 'Entrega Grátis', description: 'Para pedidos acima de R$50', validUntil: 'Hoje', status: 'active' },
  { id: 'C3', code: 'QUARTAFLAME', discount: 'R$ 15,00 OFF', description: 'Exclusivo para burgers duplos', validUntil: 'Expirado', status: 'expired' },
];

const POINTS_HISTORY = [
  { id: 1, action: 'Pedido #CL-9021', date: '20/10', points: '+54', type: 'earn' },
  { id: 2, action: 'Resgate: Coca-Cola', date: '18/10', points: '-200', type: 'spend' },
  { id: 3, action: 'Pedido #CL-9102', date: '15/10', points: '+82', type: 'earn' },
  { id: 4, action: 'Bônus de Aniversário', date: '10/10', points: '+100', type: 'earn' },
];

const REWARDS = [
  { id: 1, name: 'Coca-Cola Lata', cost: 200, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=200&q=80' },
  { id: 2, name: 'Batata P', cost: 350, image: 'https://images.unsplash.com/photo-1541592106-36f520522746?auto=format&fit=crop&w=200&q=80' },
  { id: 3, name: 'Milkshake', cost: 600, image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=200&q=80' },
  { id: 4, name: 'Classic Salad', cost: 1200, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=200&q=80' },
];

export const CustomerArea: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'coupons' | 'addresses' | 'wallet'>('dashboard');

  const renderStatusBadge = (status: string) => {
    switch(status) {
      case 'delivered': return <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/30">Entregue</span>;
      case 'preparing': return <span className="bg-flame-500/20 text-flame-500 text-xs px-2 py-1 rounded-full border border-flame-500/30">Preparando</span>;
      case 'cancelled': return <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded-full border border-red-500/30">Cancelado</span>;
      default: return null;
    }
  };

  const currentTierIndex = TIERS.findIndex((t, i) => 
    MOCK_USER.points >= t.minPoints && (TIERS[i+1] ? MOCK_USER.points < TIERS[i+1].minPoints : true)
  );
  const currentTier = TIERS[currentTierIndex];
  const nextTier = TIERS[currentTierIndex + 1];

  const nextTierPoints = nextTier ? nextTier.minPoints : 2000;
  const progressPercent = Math.min((MOCK_USER.points / nextTierPoints) * 100, 100);

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Card */}
          <div className="bg-flame-900/50 backdrop-blur border border-flame-800/50 rounded-2xl p-6 text-center shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-flame-600 to-flame-400"></div>
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-gray-800 rounded-full mx-auto mb-4 border-2 border-flame-500 overflow-hidden relative shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <div className="absolute inset-0 flex items-center justify-center bg-flame-950 text-flame-500">
                    <User size={40} />
                </div>
              </div>
              <div className="absolute bottom-4 right-0 bg-flame-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full border border-black">
                NVL {currentTierIndex + 1}
              </div>
            </div>
            <h2 className="text-xl font-bold text-white">{MOCK_USER.name}</h2>
            <p className="text-gray-400 text-sm mb-4">Membro desde 2023</p>
            <div className="bg-black/40 rounded-xl p-3 flex items-center justify-between border border-white/5">
               <div className="flex items-center gap-2">
                 <div className="bg-flame-500/20 p-1.5 rounded-lg">
                   <Flame className="text-flame-500 fill-flame-500" size={16} />
                 </div>
                 <div className="text-left">
                   <p className="text-[10px] text-gray-400 uppercase font-bold">Saldo Atual</p>
                   <span className="text-white font-bold">{MOCK_USER.points}</span>
                 </div>
               </div>
               <button className="text-xs text-flame-500 font-bold hover:underline">Extrato</button>
            </div>
          </div>

          {/* Nav Menu */}
          <div className="bg-flame-900/30 border border-flame-800/30 rounded-2xl overflow-hidden">
            {[
              { id: 'dashboard', icon: Zap, label: 'Clube do Fogo' },
              { id: 'coupons', icon: Ticket, label: 'Meus Cupons' },
              { id: 'orders', icon: Package, label: 'Meus Pedidos' },
              { id: 'addresses', icon: MapPin, label: 'Endereços' },
              { id: 'wallet', icon: CreditCard, label: 'Carteira' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between p-4 transition-all ${
                  activeTab === item.id 
                    ? 'bg-flame-500/10 text-flame-500 border-l-4 border-flame-500' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </div>
                <ChevronRight size={16} className={`transition-transform ${activeTab === item.id ? 'rotate-90' : ''}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          
          {/* LOYALTY DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-4">Clube do Fogo</h2>
              
              {/* Main Status Banner */}
              <div className="relative overflow-hidden rounded-3xl border border-flame-500/30 shadow-[0_0_40px_-10px_rgba(245,158,11,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-flame-900 via-flame-950 to-black z-0"></div>
                
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-flame-500/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

                <div className="relative z-10 p-6 md:p-10">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="text-flame-500 fill-flame-500" size={20} />
                        <span className="text-flame-400 font-bold tracking-widest uppercase text-sm">Status Atual</span>
                      </div>
                      <h1 className="text-4xl md:text-5xl font-black text-white italic tracking-tight uppercase">{currentTier.name}</h1>
                    </div>
                    {nextTier && (
                      <div className="text-right hidden md:block">
                        <p className="text-gray-400 text-sm">Próximo Nível</p>
                        <p className="text-white font-bold text-lg">{nextTier.name}</p>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-white">{MOCK_USER.points} pts</span>
                      <span className="text-gray-400">{nextTierPoints} pts</span>
                    </div>
                    <div className="h-4 bg-black/50 rounded-full overflow-hidden border border-white/5 relative">
                      <div 
                        className="h-full bg-gradient-to-r from-flame-600 via-flame-500 to-yellow-400 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                        style={{ width: `${progressPercent}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </div>
                    </div>
                    {nextTier ? (
                       <p className="text-xs text-gray-400 mt-2">
                         Faltam apenas <span className="text-flame-500 font-bold">{nextTierPoints - MOCK_USER.points} pontos</span> para o próximo nível!
                       </p>
                    ) : (
                      <p className="text-xs text-flame-500 font-bold mt-2">Você atingiu o nível máximo! Você é uma lenda!</p>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Tiers Benefits Showcase */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Zap size={20} className="text-flame-500" /> Benefícios por Nível
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {TIERS.map((tier, index) => {
                    const isUnlocked = index <= currentTierIndex;
                    const isCurrent = index === currentTierIndex;
                    
                    return (
                      <div key={tier.id} className={`relative rounded-xl p-5 border transition-all ${isCurrent ? 'bg-flame-900/40 border-flame-500 shadow-[0_0_20px_rgba(245,158,11,0.15)] transform scale-[1.02]' : isUnlocked ? 'bg-gray-900/40 border-gray-700' : 'bg-gray-900/20 border-gray-800 opacity-60'}`}>
                        {isCurrent && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-flame-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Nível Atual
                          </span>
                        )}
                        <div className={`h-1.5 w-10 rounded-full mb-3 bg-gradient-to-r ${tier.color}`}></div>
                        <h4 className={`font-bold text-lg mb-1 ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>{tier.name}</h4>
                        <p className="text-xs text-gray-500 font-mono mb-4">{tier.minPoints} pts</p>
                        
                        <ul className="space-y-2">
                          {tier.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                               {isUnlocked ? <Check size={14} className="text-green-500 mt-0.5 shrink-0" /> : <Lock size={14} className="text-gray-600 mt-0.5 shrink-0" />}
                               <span className={isUnlocked ? 'text-gray-300' : 'text-gray-600'}>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Rewards Store */}
                <div className="md:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Gift size={20} className="text-flame-500" /> Recompensas Disponíveis
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                    {REWARDS.map((reward) => {
                      const canAfford = MOCK_USER.points >= reward.cost;
                      return (
                        <div key={reward.id} className={`bg-flame-900/30 border ${canAfford ? 'border-flame-800/50 hover:border-flame-500' : 'border-gray-800 opacity-60'} rounded-xl overflow-hidden transition-all group`}>
                          <div className="h-32 overflow-hidden relative">
                            <img src={reward.image} alt={reward.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute top-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 backdrop-blur-md">
                              <Flame size={10} className="text-flame-500 fill-flame-500" /> {reward.cost}
                            </div>
                          </div>
                          <div className="p-3">
                            <h4 className="font-bold text-white text-sm mb-2 truncate">{reward.name}</h4>
                            <button 
                              disabled={!canAfford}
                              className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                                canAfford 
                                  ? 'bg-flame-500 hover:bg-flame-400 text-black' 
                                  : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                              }`}
                            >
                              {canAfford ? <Unlock size={12} /> : <Lock size={12} />}
                              {canAfford ? 'Resgatar' : 'Bloqueado'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: History & Refer */}
                <div className="space-y-6">
                  {/* Referral Card */}
                  <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-5 border border-indigo-500/30 shadow-lg relative overflow-hidden">
                    <div className="relative z-10">
                       <h3 className="font-bold text-white mb-1 flex items-center gap-2"><Share2 size={16} /> Indique e Ganhe</h3>
                       <p className="text-indigo-200 text-xs mb-3">Ganhe 50 pontos por amigo que fizer o primeiro pedido.</p>
                       <div className="bg-black/30 border border-white/10 rounded-lg p-2 flex justify-between items-center">
                          <code className="text-white font-mono text-sm font-bold">CANADA2024</code>
                          <button className="text-xs bg-white text-indigo-900 font-bold px-2 py-1 rounded hover:bg-indigo-100">Copiar</button>
                       </div>
                    </div>
                  </div>

                  {/* Points History */}
                  <div className="bg-flame-900/30 border border-flame-800/30 rounded-2xl p-5">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                      <History size={18} className="text-gray-400" /> Últimas Movimentações
                    </h3>
                    <div className="space-y-4">
                      {POINTS_HISTORY.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-sm border-b border-gray-800/50 pb-2 last:border-0 last:pb-0">
                          <div>
                            <p className="text-white font-medium">{item.action}</p>
                            <p className="text-gray-500 text-xs">{item.date}</p>
                          </div>
                          <span className={`font-bold ${item.type === 'earn' ? 'text-green-400' : 'text-red-400'}`}>
                            {item.points}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 text-xs text-center text-gray-500 hover:text-white transition-colors">
                      Ver histórico completo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* COUPONS TAB */}
          {activeTab === 'coupons' && (
             <div className="animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-6">Meus Cupons</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {COUPONS.map((coupon) => (
                  <div key={coupon.id} className={`relative flex flex-col sm:flex-row bg-flame-900/20 border-2 ${coupon.status === 'active' ? 'border-flame-500 border-dashed bg-flame-500/5' : 'border-gray-800 border-dashed opacity-60 grayscale'} rounded-xl overflow-hidden`}>
                    
                    {/* Punch holes visualization */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-black rounded-full"></div>
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-black rounded-full"></div>

                    <div className="p-5 flex-1 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-dashed border-gray-700/50">
                       <h3 className={`text-xl font-black ${coupon.status === 'active' ? 'text-flame-500' : 'text-gray-500'}`}>{coupon.discount}</h3>
                       <p className="text-gray-300 text-sm font-medium">{coupon.description}</p>
                       <p className="text-gray-500 text-xs mt-2">Validade: {coupon.validUntil}</p>
                    </div>

                    <div className="p-4 bg-black/20 flex flex-col items-center justify-center gap-2 min-w-[140px]">
                       <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Código</span>
                       <div className="bg-black/40 border border-white/10 rounded px-3 py-1 font-mono text-white font-bold tracking-wider">
                         {coupon.code}
                       </div>
                       {coupon.status === 'active' ? (
                         <button className="text-xs flex items-center gap-1 text-flame-500 hover:text-white transition-colors font-bold mt-1">
                           <Copy size={12} /> Copiar
                         </button>
                       ) : (
                         <span className="text-xs text-red-500 font-bold mt-1">Expirado</span>
                       )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
             <div className="animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-6">Meus Pedidos</h2>
              <div className="space-y-4">
                {MOCK_USER.orders.map((order) => (
                  <div key={order.id} className="bg-flame-900/30 border border-flame-800/30 rounded-xl p-5 hover:border-flame-500/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                       <div className="flex items-center gap-4">
                          <div className="bg-flame-950 p-3 rounded-lg border border-flame-800">
                             <Package className="text-flame-500" size={24} />
                          </div>
                          <div>
                            <p className="text-white font-bold text-lg">{order.id}</p>
                            <p className="text-gray-500 text-sm flex items-center gap-1"><Clock size={12}/> {order.date}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-4">
                          {renderStatusBadge(order.status)}
                          <p className="text-white font-bold text-xl">R$ {order.total.toFixed(2)}</p>
                       </div>
                    </div>
                    
                    <div className="border-t border-gray-800 pt-4">
                       <p className="text-gray-400 text-sm mb-3 line-clamp-1">{order.items.join(', ')}</p>
                       <div className="flex gap-3">
                         <button className="flex-1 bg-flame-900 hover:bg-flame-800 text-white py-2 rounded-lg text-sm font-medium transition-colors">Detalhes</button>
                         <button className="flex-1 bg-flame-500 hover:bg-flame-400 text-black py-2 rounded-lg text-sm font-bold transition-colors">Pedir Novamente</button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold text-white">Meus Endereços</h2>
                 <button className="flex items-center gap-2 bg-flame-500 hover:bg-flame-400 text-black px-4 py-2 rounded-lg font-bold text-sm transition-colors">
                    <Plus size={16} /> Novo Endereço
                 </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_USER.addresses.map((addr) => (
                  <div key={addr.id} className={`border rounded-xl p-5 relative ${addr.isDefault ? 'bg-flame-900/40 border-flame-500' : 'bg-flame-900/20 border-flame-800/30'}`}>
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 text-[10px] uppercase font-bold bg-flame-500 text-black px-2 py-0.5 rounded">Padrão</span>
                    )}
                    <div className="flex items-start gap-3 mb-3">
                       <MapPin className={addr.isDefault ? "text-flame-500" : "text-gray-500"} size={20} />
                       <div>
                          <h3 className="text-white font-bold">{addr.label}</h3>
                          <p className="text-gray-400 text-sm mt-1">
                             {addr.street}, {addr.number} {addr.complement ? `- ${addr.complement}` : ''}
                          </p>
                          <p className="text-gray-500 text-xs mt-1">{addr.neighborhood}</p>
                       </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                       <button className="text-gray-400 hover:text-white text-xs font-medium flex items-center gap-1 p-2 hover:bg-white/5 rounded"><Edit2 size={12}/> Editar</button>
                       {!addr.isDefault && <button className="text-flame-500 hover:text-flame-400 text-xs font-medium p-2 hover:bg-white/5 rounded">Definir como Padrão</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WALLET TAB (Placeholder) */}
          {activeTab === 'wallet' && (
            <div className="animate-fade-in text-center py-12 bg-flame-900/20 border border-flame-800/30 rounded-2xl">
               <div className="bg-gray-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard size={40} className="text-gray-500" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2">Nenhum cartão salvo</h3>
               <p className="text-gray-400 max-w-sm mx-auto mb-6">Adicione cartões de crédito para um checkout mais rápido e seguro.</p>
               <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition-colors">
                  Adicionar Cartão
               </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};