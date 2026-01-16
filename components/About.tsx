import React from 'react';
import { MapPin, Clock, Truck, Phone } from 'lucide-react';
import { DELIVERY_FEE, RESTAURANT_ADDRESS, RESTAURANT_COORDS } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 max-w-5xl mx-auto">
      <div className="bg-flame-900/50 backdrop-blur rounded-3xl p-8 border border-flame-800/50 shadow-2xl">
        <h1 className="text-4xl font-bold mb-8 text-center text-white">Sobre o <span className="text-flame-500">CanadaLanches</span></h1>
        
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div className="bg-black/30 p-6 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-bold text-flame-400 mb-4 flex items-center gap-2">
                <Truck /> Taxa de Entrega
              </h3>
              <p className="text-gray-300 text-lg">
                Nossa taxa de entrega é fixa para toda a região central.
              </p>
              <div className="mt-4 text-3xl font-bold text-white">
                R$ {DELIVERY_FEE.toFixed(2)}
              </div>
            </div>

            <div className="space-y-4">
               <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <MapPin className="text-flame-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Localização</h4>
                    <p className="text-gray-400">{RESTAURANT_ADDRESS}</p>
                  </div>
               </div>

               <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <Clock className="text-flame-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Horário de Funcionamento</h4>
                    <p className="text-gray-400">Terça a Domingo: 18h às 23h30</p>
                    <p className="text-gray-400">Sexta e Sábado: Até 00h30</p>
                  </div>
               </div>

               <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <Phone className="text-flame-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Contato</h4>
                    <p className="text-gray-400">(47) 99999-9999</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="h-full min-h-[300px] rounded-2xl overflow-hidden relative shadow-lg border border-gray-700">
             {/* Map Placeholder */}
            <img 
              src={RESTAURANT_COORDS} 
              alt="Mapa" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center group cursor-pointer hover:bg-black/40 transition-colors">
              <button className="bg-flame-500 text-black font-bold py-2 px-6 rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                Ver no Google Maps
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-gray-500 text-sm">© 2024 CanadaLanches. Todos os direitos reservados. Design Profissional.</p>
      </div>
    </div>
  );
};