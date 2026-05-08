import React, { useState } from 'react';
import { Package, Truck, Wine, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What defines 'Goro da Mansão' as elite?",
      answer: "Unlike standard mixers, Goro is formulated with high-performance botanical extracts and a proprietary electrolyte blend designed to maintain mental clarity while you're owning the VIP floor. It's the intersection of gym discipline and nightlife prestige."
    },
    {
      question: "Is this a pre-workout or a mixer?",
      answer: "It's a 'Performance Lifestyle Beverage.' While it contains elements familiar to the maromba culture, it is specifically balanced for social environments where looking and feeling elite is the only objective."
    }
  ];

  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <span className="font-sans text-xs font-bold text-toxic-green border border-toxic-green/30 px-4 py-1 inline-block mb-4 uppercase italic">Elite Intelligence</span>
        <h1 className="font-display text-6xl text-white uppercase mb-6">INTEL HUB</h1>
        <p className="font-sans text-lg max-w-2xl mx-auto text-gray-400">Everything you need to know about the most exclusive performance beverage in the game. No excuses, just facts.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-20 max-w-7xl mx-auto px-6">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="bg-[#111] border border-gray-800 p-6 flex flex-col gap-2 sticky top-32">
            <h3 className="font-sans text-xs font-bold text-toxic-green mb-4 px-2 uppercase tracking-widest">CATEGORIES</h3>
            
            <button className="bg-toxic-green text-black font-sans text-sm font-bold italic uppercase flex items-center justify-between p-4 translate-x-1 transition-all">
              <span>Product</span>
              <Package size={20} />
            </button>
            <button className="text-gray-400 hover:bg-[#222] font-sans text-sm font-bold flex items-center justify-between p-4 transition-all">
              <span>Shipping</span>
              <Truck size={20} />
            </button>
            <button className="text-gray-400 hover:bg-[#222] font-sans text-sm font-bold flex items-center justify-between p-4 transition-all">
              <span>Consumption</span>
              <Wine size={20} />
            </button>
            <button className="text-gray-400 hover:bg-[#222] font-sans text-sm font-bold flex items-center justify-between p-4 transition-all">
              <span>Safety</span>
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
              <h2 className="font-display text-4xl text-white uppercase italic">Product Intel</h2>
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
              <h2 className="font-display text-4xl text-white uppercase italic">Stealth Logistics</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-[#111] border border-gray-800 hover:border-toxic-green/50 transition-colors">
                <button 
                  onClick={() => toggleAccordion(100)}
                  className="w-full flex justify-between items-center p-6 cursor-pointer outline-none"
                >
                  <h4 className="font-sans text-lg text-white font-bold uppercase tracking-wide text-left">How fast does the supply reach the base?</h4>
                  {openIndex === 100 ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
                </button>
                {openIndex === 100 && (
                  <div className="px-6 pb-6 border-t border-gray-800 pt-4">
                    <p className="text-gray-400 font-sans text-base leading-relaxed">
                      Standard deployment takes 3-5 business days. VIP members receive priority logistics, often seeing arrival within 48 hours of order confirmation.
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
                <h3 className="font-display text-3xl text-white uppercase mb-2">STILL HAVE QUESTIONS?</h3>
                <p className="text-gray-400 font-sans text-base">Our concierge team is standing by for the elite 24/7.</p>
              </div>
              <button className="bg-toxic-green text-black font-display text-2xl px-10 py-4 uppercase italic hover:scale-105 transition-transform active:scale-95 shadow-neon-green">
                CONTACT CONCIERGE
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
