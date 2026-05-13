import React, { useState } from 'react';
import { Package, Truck, Wine, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "O que define o 'Goro da Mansão' como elite?",
      answer: "Diferente de misturas comuns, o Goro é formulado com extratos botânicos de alta performance e um blend exclusivo de eletrólitos projetado para manter a clareza mental enquanto você domina o camarote VIP. É a intersecção entre a disciplina do treino e o prestígio da vida noturna."
    },
    {
      question: "Isso é um pré-treino ou um drink?",
      answer: "É uma 'Bebida de Estilo de Vida e Performance'. Embora contenha elementos familiares à cultura maromba, é especificamente balanceada para ambientes sociais onde parecer e se sentir da elite é o único objetivo."
    }
  ];

  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <span className="font-sans text-xs font-bold text-toxic-green border border-toxic-green/30 px-4 py-1 inline-block mb-4 uppercase italic">Inteligência de Elite</span>
        <h1 className="font-display text-6xl text-white uppercase mb-6">CENTRAL DE INTELIGÊNCIA</h1>
        <p className="font-sans text-lg max-w-2xl mx-auto text-gray-400">Tudo o que você precisa saber sobre a bebida de performance mais exclusiva do mercado. Sem desculpas, apenas fatos.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-20 max-w-7xl mx-auto px-6">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="bg-[#111] border border-gray-800 p-6 flex flex-col gap-2 sticky top-32">
            <h3 className="font-sans text-xs font-bold text-toxic-green mb-4 px-2 uppercase tracking-widest">CATEGORIAS</h3>
            
            <button className="bg-toxic-green text-black font-sans text-sm font-bold italic uppercase flex items-center justify-between p-4 translate-x-1 transition-all">
              <span>Produto</span>
              <Package size={20} />
            </button>
            <button className="text-gray-400 hover:bg-[#222] font-sans text-sm font-bold flex items-center justify-between p-4 transition-all">
              <span>Frete</span>
              <Truck size={20} />
            </button>
            <button className="text-gray-400 hover:bg-[#222] font-sans text-sm font-bold flex items-center justify-between p-4 transition-all">
              <span>Consumo</span>
              <Wine size={20} />
            </button>
            <button className="text-gray-400 hover:bg-[#222] font-sans text-sm font-bold flex items-center justify-between p-4 transition-all">
              <span>Segurança</span>
              <ShieldCheck size={20} />
            </button>
          </div>
        </aside>

        {/* FAQ Accordions */}
        <div className="lg:col-span-9 space-y-10">
          
          {/* Category Section */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Package className="text-toxic-green" size={32} />
              <h2 className="font-display text-4xl text-white uppercase italic">Inteligência do Produto</h2>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-[#111] border border-gray-800 hover:border-toxic-green/50 transition-colors">
                  <button 
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center p-6 cursor-pointer outline-none"
                  >
                    <h4 className="font-sans text-lg text-white font-bold uppercase tracking-wide text-left">{faq.question}</h4>
                    {openIndex === index ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-6 border-t border-gray-800 pt-4">
                      <p className="text-gray-400 font-sans text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Intel */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Truck className="text-toxic-green" size={32} />
              <h2 className="font-display text-4xl text-white uppercase italic">Logística e Entrega</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-[#111] border border-gray-800 hover:border-toxic-green/50 transition-colors">
                <button 
                  onClick={() => toggleAccordion(100)}
                  className="w-full flex justify-between items-center p-6 cursor-pointer outline-none"
                >
                  <h4 className="font-sans text-lg text-white font-bold uppercase tracking-wide text-left">Quão rápido o suprimento chega à base?</h4>
                  {openIndex === 100 ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
                </button>
                {openIndex === 100 && (
                  <div className="px-6 pb-6 border-t border-gray-800 pt-4">
                    <p className="text-gray-400 font-sans text-base leading-relaxed">
                      A entrega padrão leva de 3 a 5 dias úteis. Membros VIP recebem logística prioritária, muitas vezes recebendo o pedido em até 48 horas após a confirmação.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* CTA Support Section */}
          <div className="mt-20 bg-[#111] border border-toxic-green p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-toxic-green opacity-5 translate-x-16 -translate-y-16 rotate-45"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div>
                <h3 className="font-display text-3xl text-white uppercase mb-2">AINDA TEM DÚVIDAS?</h3>
                <p className="text-gray-400 font-sans text-base">Nossa equipe de concierge está à disposição da elite 24/7.</p>
              </div>
              <button className="bg-toxic-green text-black font-display text-2xl px-10 py-4 uppercase italic hover:scale-105 transition-transform active:scale-95 shadow-neon-green">
                FALAR COM O CONCIERGE
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
