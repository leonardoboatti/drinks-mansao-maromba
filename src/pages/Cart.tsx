import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Lock, Award } from 'lucide-react';

export const Cart: React.FC = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'PRÉ-TREINO BLACK EDITION',
      flavor: 'VENOM LIME',
      price: 59.00,
      quantity: 1,
      badge: 'Mais Vendido',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA64HDVqziikgSI-JsfN-eLwcVzyVw1foxU_mqUu-IqRQej5chwVM4zhBmBd6iSNJDfx3QlCsz3JNDTUGl4Q3pdF8NlzOjv0Bo9Z4uGlj0nRbBGIJYX12dqptDnUfb_wrxosOZVFFOhtrcO_IpVbEOzqkkuQQa85S4Rbh-dHN9vYoB6Gbv-WiWH31mcyzzlNpvtuIYHhlx_DXRsXxBC3nOPU7lwIoK6iRaDoUTm6WfDuEWbTRyAYRjR9gyZ_uju9PSl5uYOfXXda0A'
    },
    {
      id: 2,
      name: 'COQUETELEIRA DE TITÂNIO',
      flavor: 'COR: OBSIDIANA',
      price: 35.00,
      quantity: 2,
      badge: 'Limitado',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI9KYAJSWMDn4ych7m6T6LTRx27jAp3MPesesgZjRsQbbtXV9cqn5WwiWZRD7U9eRlpisp1wpv00eCCc0Ty8TMJlcQBeXliA1IUVooCQciGXA5WKfU4eXMQb-_uFFGR5Ho_izRydnFUyeIEqn_9BXdczzID7D6_Fv0tJNxHQzbPNJTuCYJLk1lWK2avtS_n6ClIiGkYKWZi8qtQQYaGwQzOjOQ6qIJxeNYj-bjUiNG0NGel1NE6sC59ylDiWU_fVU0aCYs1DMBi_Y'
    }
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
      <div className="mb-10">
        <h1 className="font-display text-5xl md:text-6xl uppercase italic text-white">SEU ARSENAL</h1>
        <p className="font-sans text-xs font-bold text-electric-magenta uppercase tracking-widest mt-2">{items.length} Itens Prontos para a Batalha</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Item List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-[#111] border border-gray-800 p-4 flex flex-col md:flex-row gap-6 items-center group transition-all duration-300 hover:border-electric-magenta">
              <div className="w-full md:w-32 h-32 bg-black shrink-0 overflow-hidden relative">
                <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
              </div>
              <div className="flex-grow w-full">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-sans text-[10px] font-bold text-electric-magenta border border-electric-magenta px-2 py-1 mb-2 inline-block uppercase">{item.badge}</span>
                    <h3 className="font-display text-3xl uppercase text-white leading-none">{item.name}</h3>
                    <p className="font-sans text-sm text-gray-400 mt-1">{item.flavor}</p>
                  </div>
                  <p className="font-display text-3xl text-white">R$ {item.price.toFixed(2)}</p>
                </div>
                <div className="flex justify-between items-center mt-6">
                  <div className="flex items-center border border-gray-800 bg-black">
                    <button onClick={() => updateQuantity(item.id, -1)} className="px-4 py-2 hover:bg-[#222] transition-colors text-white"><Minus size={16}/></button>
                    <span className="px-4 font-sans font-bold text-white">{String(item.quantity).padStart(2, '0')}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="px-4 py-2 hover:bg-[#222] transition-colors text-white"><Plus size={16}/></button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-electric-magenta transition-colors flex items-center gap-2">
                    <Trash2 size={16} />
                    <span className="font-sans text-xs font-bold">REMOVER</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Column */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
          <div className="bg-black border-2 border-gray-800 p-8">
            <h2 className="font-display text-3xl uppercase text-white mb-8">RESUMO DA MISSÃO</h2>
            <div className="space-y-4 border-b border-gray-800 pb-8 mb-8">
              <div className="flex justify-between">
                <span className="font-sans text-xs font-bold text-gray-400 uppercase">SUBTOTAL</span>
                <span className="font-sans text-base text-white font-bold">R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-xs font-bold text-gray-400 uppercase">FRETE (EST.)</span>
                <span className="font-sans text-base text-electric-magenta font-bold">GRÁTIS</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-xs font-bold text-gray-400 uppercase">TAXAS / IMPOSTOS</span>
                <span className="font-sans text-base text-white font-bold">R$ {tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mb-8">
              <label className="font-sans text-xs font-bold text-gray-400 uppercase mb-2 block">CUPOM DE DESCONTO</label>
              <div className="flex gap-2">
                <input className="bg-[#111] border-b-2 border-gray-800 focus:border-electric-magenta focus:ring-0 text-white font-sans w-full px-4 py-2 transition-all outline-none" placeholder="DIGITE O CÓDIGO" type="text" />
                <button className="bg-[#222] border border-gray-800 px-6 font-sans text-xs font-bold hover:bg-electric-magenta hover:text-white transition-all uppercase text-gray-400">APLICAR</button>
              </div>
            </div>
            
            <div className="flex justify-between items-end mb-8">
              <span className="font-display text-3xl uppercase text-white">TOTAL</span>
              <span className="font-display text-5xl text-electric-magenta leading-none">R$ {total.toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="block text-center w-full bg-electric-magenta text-white font-display text-3xl py-4 uppercase hover:brightness-110 active:scale-95 transition-all shadow-neon-magenta">
              FINALIZAR COMPRA
            </Link>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-500">
              <Lock size={14} />
              <span className="font-sans text-[10px] uppercase tracking-tighter font-bold">TRANSAÇÃO SEGURA E CRIPTOGRAFADA</span>
            </div>
          </div>
          
          {/* Extra Value Add */}
          <div className="bg-electric-magenta/10 border border-electric-magenta/30 p-4 flex gap-4 items-center">
            <Award className="text-electric-magenta" size={32} />
            <div>
              <p className="font-sans text-xs font-bold text-electric-magenta uppercase">STATUS VIP PENDENTE</p>
              <p className="font-sans text-sm text-gray-400">Faltam R$ 21,00 para desbloquear as recompensas de Alta Performance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
