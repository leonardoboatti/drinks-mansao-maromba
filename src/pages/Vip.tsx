import React from 'react';
import { Award, Rocket, HeadphonesIcon, Calendar } from 'lucide-react';

export const Vip: React.FC = () => {
  return (
    <div className="pt-24 pb-32 max-w-7xl mx-auto px-6 min-h-screen">
      {/* Hero Profile Section */}
      <section className="flex flex-col md:flex-row gap-8 items-center py-12 bg-gray-900/30 border border-gray-800 rounded-xl p-8 mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Award size={120} />
        </div>
        <div className="relative">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-electric-magenta p-1 shadow-neon-magenta">
            <img 
              alt="Rodrigo Goes" 
              className="w-full h-full object-cover rounded-full" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl2iR0nzb8uByKXZ5BIJXjiTZD-e5fC9pjaOYkBCf4iLq85naYrE17GCUsE0kF_hoGYUDKwU_2gkjyhjOdnXTrWXscfmOQJU1novUIp5kc_LOwmUGWX3YAedtnflH-REyh3V82L7hUtfoDABT5d1JyOAvKHiRVhUYhnV87ol7KHWJziOxA1WbLVGECswaf2lnvakJ1HpnvkU7tEIUmBWxLdQt8p_elKjr6dPrCrIzBIyIyHD8_FB5pwm97wH3pFmXJNpbU-yjdVG8"
            />
          </div>
          <div className="absolute -bottom-2 right-4 bg-circuit-green text-black px-4 py-1 font-sans text-xs font-bold rounded-full uppercase">
            Membro Gold
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="font-display text-5xl md:text-7xl uppercase text-electric-magenta mb-2">RODRIGO GOES</h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <div className="bg-[#111] border border-gray-800 p-4 min-w-[200px]">
              <p className="font-sans text-xs text-gray-400 font-bold uppercase mb-2">Pontos Acumulados</p>
              <p className="font-display text-3xl text-circuit-green">12,500</p>
            </div>
            <div className="bg-[#111] border border-gray-800 p-4 min-w-[200px]">
              <p className="font-sans text-xs text-gray-400 font-bold uppercase mb-2">Próximo Nível: Platinum</p>
              <div className="w-full bg-[#222] h-4 mt-2 border border-gray-800">
                <div className="bg-circuit-green h-full w-[85%]"></div>
              </div>
              <p className="font-sans text-xs font-bold text-circuit-green text-right mt-1">85% CONCLUÍDO</p>
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Drops Grid */}
      <section className="mb-20">
        <div className="flex items-end justify-between mb-8">
          <h3 className="font-display text-4xl uppercase border-l-8 border-electric-magenta pl-4 text-white">Lançamentos Exclusivos</h3>
          <span className="font-sans text-xs font-bold text-gray-400 mb-2">CONTEÚDO RESTRITO // APENAS MEMBROS</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Drop Item 1 */}
          <div className="bg-[#111] border border-gray-800 overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <img 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ_9cnm0U1GBVPMyDyJ-XrCUGgKyKf-klx0btdPb69rVz3erA9YTSp-S5KUos2zijh3pcQiwd0S7GbOkZy-tgnhOFAewk7oBHTg8b3tmlDrX-SszeM1eNpt6Sa4iXA6ORVvUA-PC8iW_FooAo_CipO-VhNQVSShJ9zeKYbI_ysxdl5ap8Xam7bJIE3eD2nk9Zv60ioVkBThXxWTu6kb7yYewkvcwYsmfopFHkCAADztxF7mY1Z0e0lrAPY2pMYDmqfFjFYlodJE_Y"
              />
              <div className="absolute top-4 left-4 bg-electric-magenta text-white px-4 py-1 font-sans text-xs font-bold uppercase">SAFRA 2024</div>
            </div>
            <div className="p-6 flex justify-between items-center bg-[#111]">
              <div>
                <h4 className="font-display text-2xl uppercase text-electric-magenta">Goro Black Label</h4>
                <p className="font-sans text-xs font-bold text-gray-400 mt-1">EDIÇÃO LIMITADA / 500 UNIDADES</p>
              </div>
              <button className="bg-electric-magenta text-white px-6 py-3 font-display uppercase text-xl active:scale-95 transition-transform shadow-neon-magenta">GARANTIR</button>
            </div>
          </div>
          {/* Drop Item 2 */}
          <div className="bg-[#111] border border-gray-800 overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <img 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfKYtZ9VTVY1cYWVdQ3s5INfminL1MEj8ur-xHHEwoskeyA9OBVhQ0WhOOEHIIh81OZqc_kGz33ir-eCFrWj88a-WQxkRb_Eq96TV1bBJGSbsYFxh1TstWauiOm8ksJNC75nwyGwOqXgpzl1m3tUFDcpoGHpxPqlW1_a_5YLDOLaoNtBHszyMReIvTQd4PWsaPlf_Gy7NVWwSSB5wNZgXBhn4bKnlGzm__wDZMcC_rWRbhlixUQolN3BYjsY2LAmC_h4y2OQT3_Sw"
              />
              <div className="absolute top-4 left-4 bg-circuit-green text-black px-4 py-1 font-sans text-xs font-bold uppercase">ULTRA RARO</div>
            </div>
            <div className="p-6 flex justify-between items-center bg-[#111]">
              <div>
                <h4 className="font-display text-2xl uppercase text-electric-magenta">Coqueteleira de Titânio</h4>
                <p className="font-sans text-xs font-bold text-gray-400 mt-1">EDIÇÃO GOLD / ACABAMENTO EM TITÂNIO</p>
              </div>
              <button className="bg-electric-magenta text-white px-6 py-3 font-display uppercase text-xl active:scale-95 transition-transform shadow-neon-magenta">GARANTIR</button>
            </div>
          </div>
        </div>
      </section>

      {/* VIP Benefits Bento Grid */}
      <section className="mb-20">
        <h3 className="font-display text-4xl uppercase mb-8 border-l-8 border-circuit-green pl-4 text-white">Benefícios do Cofre</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-[#1a1a1a] p-8 border border-gray-800 flex flex-col justify-between">
            <div>
              <Rocket className="text-circuit-green w-10 h-10 mb-4" />
              <h4 className="font-display text-3xl uppercase text-white">Acesso Antecipado a Lançamentos</h4>
              <p className="font-sans text-base text-gray-400 mt-2">Fure a fila. Membros VIP têm acesso a todas as linhas de performance 48 horas antes do lançamento geral.</p>
            </div>
            <div className="mt-8 border-t border-gray-800 pt-4 font-sans text-xs font-bold text-circuit-green flex items-center gap-2 uppercase">
              <span>●</span> VANTAGEM ATIVA
            </div>
          </div>
          <div className="bg-[#220011] p-8 border border-electric-magenta/50 group hover:bg-[#330022] transition-colors">
            <HeadphonesIcon className="text-electric-magenta w-10 h-10 mb-4" />
            <h4 className="font-display text-3xl uppercase text-white">Suporte de Elite 24/7</h4>
            <p className="font-sans text-base text-electric-magenta/80 mt-2">Linha direta de concierge para logística e conselhos sobre suplementação.</p>
          </div>
          <div className="md:col-span-3 bg-[#111] p-8 border border-gray-800 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <Calendar className="text-electric-magenta w-8 h-8 mb-4 hidden md:block" />
              <h4 className="font-display text-3xl uppercase text-electric-magenta">Convites para Eventos Exclusivos</h4>
              <p className="font-sans text-base text-gray-400 mt-2">Acesso aos eventos da Mansão e áreas VIP em circuitos internacionais.</p>
            </div>
            <button className="w-full md:w-auto border-2 border-electric-magenta text-electric-magenta px-8 py-4 font-display uppercase hover:bg-electric-magenta/10 transition-all text-2xl">VER CALENDÁRIO</button>
          </div>
        </div>
      </section>
    </div>
  );
};
