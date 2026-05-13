import React from 'react';
import { Lock, ShieldCheck, Truck } from 'lucide-react';


export const Checkout: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Multi-step Form */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-electric-magenta text-white w-10 h-10 flex items-center justify-center font-sans text-sm font-bold italic">01</div>
              <span className="font-sans text-xs font-bold text-electric-magenta uppercase">Entrega</span>
            </div>
            <div className="flex-1 h-px bg-gray-800 mx-4"></div>
            <div className="flex flex-col items-center gap-2 opacity-40">
              <div className="border border-gray-800 text-gray-500 w-10 h-10 flex items-center justify-center font-sans text-sm font-bold italic">02</div>
              <span className="font-sans text-xs font-bold uppercase text-gray-500">Pagamento</span>
            </div>
            <div className="flex-1 h-px bg-gray-800 mx-4"></div>
            <div className="flex flex-col items-center gap-2 opacity-40">
              <div className="border border-gray-800 text-gray-500 w-10 h-10 flex items-center justify-center font-sans text-sm font-bold italic">03</div>
              <span className="font-sans text-xs font-bold uppercase text-gray-500">Revisão</span>
            </div>
          </div>

          {/* Form Section: Shipping */}
          <section className="bg-[#111] border border-gray-800 p-10">
            <h2 className="font-display text-4xl text-white mb-8 uppercase italic">Detalhes de Entrega</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-sans text-xs font-bold text-gray-400 mb-2 uppercase">Nome</label>
                  <input className="bg-black border-0 border-b-2 border-gray-800 text-white p-4 focus:ring-0 focus:border-electric-magenta outline-none transition-all uppercase placeholder:opacity-30" placeholder="RODRIGO" type="text" />
                </div>
                <div className="flex flex-col">
                  <label className="font-sans text-xs font-bold text-gray-400 mb-2 uppercase">Sobrenome</label>
                  <input className="bg-black border-0 border-b-2 border-gray-800 text-white p-4 focus:ring-0 focus:border-electric-magenta outline-none transition-all uppercase placeholder:opacity-30" placeholder="GOES" type="text" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <label className="font-sans text-xs font-bold text-gray-400 mb-2 uppercase">Endereço de Entrega</label>
                <input className="bg-black border-0 border-b-2 border-gray-800 text-white p-4 focus:ring-0 focus:border-electric-magenta outline-none transition-all uppercase placeholder:opacity-30" placeholder="AV. ELITE DA MANSÃO, COBERTURA 9" type="text" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col md:col-span-1">
                  <label className="font-sans text-xs font-bold text-gray-400 mb-2 uppercase">Cidade</label>
                  <input className="bg-black border-0 border-b-2 border-gray-800 text-white p-4 focus:ring-0 focus:border-electric-magenta outline-none transition-all uppercase placeholder:opacity-30" placeholder="SÃO PAULO" type="text" />
                </div>
                <div className="flex flex-col md:col-span-1">
                  <label className="font-sans text-xs font-bold text-gray-400 mb-2 uppercase">CEP</label>
                  <input className="bg-black border-0 border-b-2 border-gray-800 text-white p-4 focus:ring-0 focus:border-electric-magenta outline-none transition-all uppercase placeholder:opacity-30" placeholder="01234-567" type="text" />
                </div>
                <div className="flex flex-col md:col-span-1">
                  <label className="font-sans text-xs font-bold text-gray-400 mb-2 uppercase">País</label>
                  <select className="bg-black border-0 border-b-2 border-gray-800 text-white p-4 focus:ring-0 focus:border-electric-magenta outline-none transition-all uppercase">
                    <option>BRASIL</option>
                    <option>EUA</option>
                    <option>REINO UNIDO</option>
                  </select>
                </div>
              </div>

              <div className="pt-8">
                <button className="w-full bg-electric-magenta text-white font-display text-2xl py-6 uppercase transition-all hover:brightness-110 active:scale-95 shadow-neon-magenta" type="button">
                  IR PARA O PAGAMENTO
                </button>
              </div>
            </form>
          </section>

          {/* Payment Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="flex items-center gap-2">
              <Lock className="text-electric-magenta" size={20} />
              <span className="font-sans text-xs font-bold uppercase text-gray-300">Criptografia Segura 256 bits</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-electric-magenta" size={20} />
              <span className="font-sans text-xs font-bold uppercase text-gray-300">Revendedor Autorizado</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="text-electric-magenta" size={20} />
              <span className="font-sans text-xs font-bold uppercase text-gray-300">Entrega Expressa VIP</span>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <aside className="lg:col-span-4">
          <div className="bg-[#111] border border-gray-800 p-8 sticky top-24">
            <h3 className="font-display text-3xl text-white mb-8 uppercase">Resumo</h3>
            
            {/* Cart Items */}
            <div className="space-y-6 mb-8">
              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 bg-black border border-gray-800 overflow-hidden flex-shrink-0">
                  <img alt="Pré-treino suplemento" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP2yX8vXzWCs2p1dKLAknxiMJmkf5M3aC1Z3NUQ6-kFApx_X273f-1g-f1F-eCYCBvSz6-90rPL6UPjP6s4XDtZkCtW1KroB1-VfP2x5TeJbS3j9iVlwgqaV1CwmYsyTlL4adPikjFCtK7qVnsdbePD4NX6Oe8qJdIdkgGJb9VG5yCBS8B3GIx4d3JMk8UA6PDE8T1CgFr2khI7su9z0UsweehHHnDOVU88VpBoumAbTEbb8Iu-fqB_LPYetMFFqbSbdVNQ2wKQac" />
                </div>
                <div className="flex-1">
                  <p className="font-sans text-sm text-white font-bold uppercase">PRÉ-TREINO "STORM"</p>
                  <p className="font-sans text-[10px] font-bold text-gray-500 uppercase italic">SABOR: NUCLEAR LIME</p>
                  <p className="font-sans text-xs font-bold text-electric-magenta mt-1">R$ 299,00</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 bg-black border border-gray-800 overflow-hidden flex-shrink-0">
                  <img alt="Gym lifting straps" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXaAF3WCtj2ibotHn7hpnlbFK3KagbxhhkeLXGrHu6DWINU1z4gSbms7uR9k0J9jnce3DKHNSoI1TBtR7_y7YdW0NdhOxOaJZWUcDaidlWsRJTgG9xSD7nfmIiq8UKojfD4DsGNqTDFBkfeHLZZXA3GbebGXKALGN39aC4pAJILhzTUy-s3jY946o6cu3qzem92wWU3m4y5vVlmNHQQI1ZMoEx-S44aByQ5179_FwQpWsEePvOpJVgJLP7Jeu7AIqRtN_2IB2pscI" />
                </div>
                <div className="flex-1">
                  <p className="font-sans text-sm text-white font-bold uppercase">STRAPS DE LEVANTAMENTO ELITE</p>
                  <p className="font-sans text-[10px] font-bold text-gray-500 uppercase italic">COR: PRETO ÔNIX</p>
                  <p className="font-sans text-xs font-bold text-electric-magenta mt-1">R$ 149,00</p>
                </div>
              </div>
            </div>

            {/* Totals */}
            <div className="border-t border-gray-800 pt-6 space-y-4">
              <div className="flex justify-between font-sans text-xs font-bold uppercase text-gray-400">
                <span>Subtotal</span>
                <span>R$ 448,00</span>
              </div>
              <div className="flex justify-between font-sans text-xs font-bold uppercase text-gray-400">
                <span>Frete</span>
                <span className="text-electric-magenta">GRÁTIS (VIP)</span>
              </div>
              <div className="flex justify-between font-display text-2xl uppercase text-white pt-4 border-t border-gray-800">
                <span>Total</span>
                <span>R$ 448,00</span>
              </div>
            </div>

            {/* Discount Code */}
            <div className="mt-8">
              <div className="flex gap-2">
                <input className="flex-1 bg-black border-0 border-b-2 border-gray-800 text-white p-3 outline-none focus:ring-0 focus:border-electric-magenta transition-all uppercase placeholder:opacity-30" placeholder="CUPOM DE DESCONTO" type="text" />
                <button className="bg-[#222] px-4 text-white font-sans text-xs font-bold uppercase border border-gray-800 hover:bg-gray-800 transition-colors">Aplicar</button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
