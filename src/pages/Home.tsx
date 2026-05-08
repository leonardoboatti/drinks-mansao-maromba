import React from 'react';
import { Link } from 'react-router-dom';
import { featuredProducts, faqs } from '../data/mockData';
import { Ban, Zap, Wine } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[921px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-50 contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhnNa1SR2CoXBsHCjThk8qX14wwZUliSFQ_wzpKqO60sqTq6mbcek7PFvLFrq3An0JLGKPLReTaCxySexh3xeJ3Y2TdvqlAovNu5sG2cMhU3tR_9N5K3e45W5PW3nk4s-T3DShCThvaohIjl5uEwrYdBPLtTNXeAmzDlXxrT93XxmA0Piou9PXkpMS7gyKIkxSzwwGW-qO-cznMBp9BwVZvRsQvNxgA4nkxCiWAh8o3hXuvKuSXmGw4HihQiVsx95BRPlD0kxPf44"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <span className="font-sans text-xs font-bold text-electric-magenta mb-4 block uppercase tracking-[0.3em]">Performance Premium</span>
            <h1 className="font-display text-7xl md:text-[80px] mb-4 uppercase leading-none text-white">
              O SABOR DA FESTA.<br/><span className="text-electric-magenta">SEM LIMITES.</span>
            </h1>
            <p className="font-sans text-lg text-gray-400 mb-8 max-w-lg">
              O primeiro mix alcóolico de alta performance sem cafeína e sem taurina. Sinta a intensidade da noite sem comprometer o seu treino de amanhã.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/colecao" className="bg-electric-magenta text-white font-display text-2xl px-8 py-4 uppercase italic hover:scale-95 transition-all shadow-neon-magenta text-center">
                COMPRAR AGORA
              </Link>
              <Link to="/sobre" className="border-2 border-electric-magenta text-electric-magenta font-display text-2xl px-8 py-4 uppercase italic hover:bg-electric-magenta/10 transition-all text-center">
                CONHECER MIX
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-gray-800 p-8 bg-black group hover:border-electric-magenta transition-colors relative">
              <div className="absolute top-0 right-0 w-8 h-8 bg-[#0a0a0a] rotate-45 transform translate-x-4 -translate-y-4"></div>
              <Ban className="text-electric-magenta w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-3xl mb-2 uppercase text-white">Zero Cafeína</h3>
              <p className="font-sans text-base text-gray-400">Intensidade pura sem os efeitos colaterais de estimulantes sintéticos. Respeite seu ciclo circadiano.</p>
            </div>
            <div className="border border-gray-800 p-8 bg-black group hover:border-electric-magenta transition-colors relative">
              <div className="absolute top-0 right-0 w-8 h-8 bg-[#0a0a0a] rotate-45 transform translate-x-4 -translate-y-4"></div>
              <Zap className="text-electric-magenta w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-3xl mb-2 uppercase text-white">Performance Social</h3>
              <p className="font-sans text-base text-gray-400">Fórmula desenvolvida para quem não abre mão da vida noturna mas exige o máximo no agachamento.</p>
            </div>
            <div className="border border-gray-800 p-8 bg-black group hover:border-electric-magenta transition-colors relative">
              <div className="absolute top-0 right-0 w-8 h-8 bg-[#0a0a0a] rotate-45 transform translate-x-4 -translate-y-4"></div>
              <Wine className="text-electric-magenta w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-3xl mb-2 uppercase text-white">Sabor Insano</h3>
              <p className="font-sans text-base text-gray-400">Mixology de alto nível. Notas complexas que elevam o padrão de bebidas prontas para beber.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <h2 className="font-display text-5xl uppercase italic text-white">OS MAIS PROCURADOS</h2>
            <Link to="/colecao" className="font-sans text-xs font-bold text-electric-magenta underline tracking-widest hover:opacity-80 transition-opacity">
              VER TODOS
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-[#111] border border-gray-800 group hover:border-electric-magenta transition-all relative overflow-hidden flex flex-col">
                <div className="aspect-[3/4] bg-black relative overflow-hidden">
                  <img 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src={product.image}
                  />
                  {product.badge && (
                    <div className="absolute top-2 right-2 bg-electric-magenta text-white font-sans font-bold px-2 py-1 text-[10px]">
                      {product.badge}
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-2xl uppercase text-white leading-none pr-2">{product.name}</h3>
                    <span className="font-sans font-bold text-electric-magenta text-lg leading-none">R$ {product.price}</span>
                  </div>
                  <p className="font-sans text-sm text-gray-400 mb-4 flex-grow">{product.description}</p>
                  <Link to="/carrinho" className="w-full text-center bg-gray-800 text-white font-display text-2xl py-2 uppercase italic hover:bg-electric-magenta transition-colors block mt-auto">
                    ADICIONAR
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Summary */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-5xl uppercase italic mb-12 text-center text-white">DUVIDA DE PRINCIPIANTE?</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="group border-b border-gray-800 py-4">
                <summary className="flex justify-between items-center cursor-pointer list-none font-display text-3xl uppercase italic hover:text-electric-magenta transition-colors text-white">
                  {faq.question}
                  <span className="group-open:rotate-180 transition-transform text-electric-magenta">▼</span>
                </summary>
                <p className="pt-4 font-sans text-base text-gray-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
