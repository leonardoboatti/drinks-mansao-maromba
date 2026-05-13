import React, { useState } from 'react';
import { Minus, Plus, Bolt, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Product: React.FC = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Product Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 items-start">
        {/* Image Gallery */}
        <div className="md:col-span-7 grid grid-cols-2 gap-2">
          <div className="col-span-2 border border-gray-800 aspect-[4/5] bg-black relative overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDByhvyxPKR5spYiFzlnC-rCV75e86jp_k3tzhM7NOFuIfn2Kobpkharha6PxgAXP6eW98JbaSAPTESMkSqlXxpjpvNPxz2abAiPXRn2nmL4YG1DGzSsi_FHjl--NGJMTbU_D_40VN9NYcjY-cgY9D7aX5hTwLyIV47W62N_6cKUdoTyU0AhQogUzEJ__1UiInF4GYOU5fDQUtw0thebw17LPWitJKKJc7BUpZi79fTp_a8NYDX-pObkcz-Xgkz2cpuDfqs6Jt5z0k" 
              alt="Goro da Mansão Sabor Clássico"
            />
            <div className="absolute top-4 left-4 bg-electric-magenta text-white font-sans text-xs font-bold px-3 py-1 uppercase">Edição Limitada</div>
          </div>
          <div className="border border-gray-800 aspect-square bg-black">
            <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCJRL2P_26c8z0n7thYhGRa7Na9r0917KY8qszlQqnQJCW3RZb1l1usZJkku-yzeMFfjeIHHzAfGpElQHJMnEvmloOWvY8szITmHtXAxg_f3BmHfccj2wx1p3ICKHORmuIRjX7cQLXy-vNN1g7TboApxAwP3jD1kJeU43DAq1h_gCzLPcbN-easnm56xlbK2f2JYqWGgjQDYx5Onk0d6u_U4Znj_n89BP04AqAjmTvK237htm4mPS0prbtr9w_wnjyrlXyjjmcMJQ" alt="Detalhe 1" />
          </div>
          <div className="border border-gray-800 aspect-square bg-black">
            <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4P59XZbGQOH-r3dHfSMEraMn6bAVXwVvnL7-o5tCxAe6u6wRDJBOiT7Pt68HcLcq9OULAxNbob860-DpS62cGcAZLAlcYL7L0fuaR1FNGTZafTKvMFi8tZ66EtPqJSKwZfWzzlnn2qMYJ2nSoAqgDrkPNOCVR0O8UPe2KuWzL5I85t9DIegBWgB1SfRshBKP7ZRo0T7kvdnf_-QQvWraJm925yh0Mo1562lv4jd4MRohaWgsmyJSAqOP7Mk83_IF4zHBXhLLOuLo" alt="Detalhe 2" />
          </div>
        </div>

        {/* Product Details Sticky Column */}
        <div className="md:col-span-5 md:sticky md:top-[100px] flex flex-col gap-8">
          <div className="space-y-2">
            <span className="font-sans text-xs font-bold text-electric-magenta uppercase tracking-widest">Pré-Treino & Estilo de Vida</span>
            <h1 className="font-display text-5xl md:text-6xl uppercase text-white leading-none">GORO DA MANSÃO<br/>SABOR CLÁSSICO</h1>
          </div>
          
          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl text-electric-magenta">R$ 89,00</span>
            <span className="font-sans text-base text-gray-500 line-through">R$ 110,00</span>
            <div className="ml-auto border border-electric-magenta/30 bg-electric-magenta/10 px-3 py-1 font-sans text-xs font-bold text-electric-magenta">20% OFF HOJE</div>
          </div>
          
          <p className="font-sans text-lg text-gray-400">
            Desenvolvido para a elite que transita dos treinos pesados para eventos de alto nível. O Sabor Clássico oferece energia limpa sem agitação, contando com nosso complexo exclusivo de redução de danos para performance contínua.
          </p>

          {/* Purchase Options */}
          <div className="flex flex-col gap-4 mt-4">
            <label className="group flex items-center justify-between p-6 border-2 border-electric-magenta bg-[#111] cursor-pointer transition-all">
              <div className="flex items-center gap-4">
                <input defaultChecked className="w-5 h-5 text-electric-magenta bg-black border-gray-800 focus:ring-0 accent-electric-magenta" name="purchase_type" type="radio" />
                <div>
                  <div className="font-sans text-xs font-bold text-white uppercase">Assine e Economize</div>
                  <div className="font-sans text-sm text-gray-400">Entregue a cada 30 dias. Cancele quando quiser.</div>
                </div>
              </div>
              <span className="font-display text-3xl text-electric-magenta">R$ 69,00</span>
            </label>

            <label className="group flex items-center justify-between p-6 border border-gray-800 bg-black cursor-pointer hover:bg-[#111] transition-all">
              <div className="flex items-center gap-4">
                <input className="w-5 h-5 text-electric-magenta bg-black border-gray-800 focus:ring-0 accent-electric-magenta" name="purchase_type" type="radio" />
                <div>
                  <div className="font-sans text-xs font-bold text-gray-400 uppercase">Compra Avulsa</div>
                </div>
              </div>
              <span className="font-display text-3xl text-gray-400">R$ 89,00</span>
            </label>
          </div>

          {/* Action Blocks */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="flex border border-gray-800 bg-[#111] h-[64px]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-full flex items-center justify-center text-white hover:bg-[#222]"><Minus size={20}/></button>
                <input readOnly className="w-12 h-full bg-transparent border-none text-center font-sans font-bold text-white focus:ring-0 outline-none" type="text" value={quantity} />
                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-full flex items-center justify-center text-white hover:bg-[#222]"><Plus size={20}/></button>
              </div>
              <Link to="/carrinho" className="flex-1 h-[64px] bg-electric-magenta text-white font-display text-2xl uppercase hover:brightness-110 flex items-center justify-center transition-all shadow-neon-magenta active:scale-[0.98]">
                Adicionar ao Carrinho
              </Link>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 border-t border-gray-800 pt-6 mt-4">
            <div className="text-center flex flex-col items-center">
              <Bolt className="text-electric-magenta mb-2" size={28} />
              <div className="font-sans text-[10px] font-bold text-gray-500 uppercase">Ação Instantânea</div>
            </div>
            <div className="text-center flex flex-col items-center">
              <ShieldCheck className="text-electric-magenta mb-2" size={28} />
              <div className="font-sans text-[10px] font-bold text-gray-500 uppercase">Tecnologia Bio-Shield</div>
            </div>
            <div className="text-center flex flex-col items-center">
              <CheckCircle2 className="text-electric-magenta mb-2" size={28} />
              <div className="font-sans text-[10px] font-bold text-gray-500 uppercase">Certificado em Lab</div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Benefits */}
      <section className="py-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-5xl text-white uppercase italic">PROJETADO PARA O PODER</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-10 border border-gray-800 bg-[#111] relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 text-white/5 font-display text-[120px] pointer-events-none group-hover:text-electric-magenta/10 transition-all">01</div>
            <h3 className="font-display text-3xl text-electric-magenta mb-4 uppercase">Ingredientes Base</h3>
            <ul className="space-y-2 font-sans text-base text-gray-400">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-electric-magenta"></span> Creatina Monoidratada Pura</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-electric-magenta"></span> Matriz de Beta-Alanina</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-electric-magenta"></span> Fusão de Eletrólitos</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-electric-magenta"></span> Blend Nootrópico de Foco</li>
            </ul>
          </div>
          <div className="p-10 border border-gray-800 bg-[#111] relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 text-white/5 font-display text-[120px] pointer-events-none group-hover:text-electric-magenta/10 transition-all">02</div>
            <h3 className="font-display text-3xl text-electric-magenta mb-4 uppercase">Redução de Danos</h3>
            <p className="font-sans text-base text-gray-400 leading-relaxed">
              Nossa tecnologia Bio-Shield neutraliza resíduos metabólicos durante treinos de alta intensidade, prevenindo o estresse oxidativo e garantindo que seu corpo se recupere em ritmo VIP. Sem queda de rendimento, apenas performance.
            </p>
          </div>
          <div className="p-10 border border-gray-800 bg-[#111] relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 text-white/5 font-display text-[120px] pointer-events-none group-hover:text-electric-magenta/10 transition-all">03</div>
            <h3 className="font-display text-3xl text-electric-magenta mb-4 uppercase">O Ritual</h3>
            <p className="font-sans text-base text-gray-400 leading-relaxed">
              Misture um dosador em 250ml de água gelada. Consuma 20 minutos antes do treino ou como base sofisticada para um coquetel noturno de alta performance.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
