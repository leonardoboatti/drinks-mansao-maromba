import React from 'react';
import { Dumbbell, PartyPopper, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Story: React.FC = () => {
  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 mt-[80px]">
          <img 
            className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAS0em3WXr8AdUJZm77NuFSx92jPiHxQlSgOWGfYAnV61quUTBO2vIHnkP5BIdTwB_ilYm_-qlF9eQJiY4YUlloNkVY_dACzV8dsvbhymjmTGS7iLKQLpqTNpeekw_MkV4NsVPFpqoBEa7RRPn98eBT4hi5d2Qbt734rcG0Q_LelNfJaj32yTqEZTqnC2XqYNVHGQd-HJStCyUEqlmzUGahqVRs6BJc_XpT9Ba8e9s2wMH2yYYcjqQ3ox9aQmFGfWBIrOsridGjWB4"
            alt="Gym background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mt-[80px]">
          <span className="font-sans text-xs font-bold text-toxic-green uppercase tracking-[0.3em] block mb-4">A JORNADA VISIONÁRIA</span>
          <h1 className="font-display text-7xl uppercase leading-none mb-10 shadow-neon-green text-white">
            APENAS PARA A <span className="text-toxic-green">ELITE</span>.
          </h1>
          <p className="font-sans text-lg max-w-2xl mx-auto text-gray-400">
            Nascido no concreto banhado a suor da Mansão Maromba, o Goro é a ponte entre o auge da performance física e o prestígio inegável da noite.
          </p>
        </div>
      </section>

      {/* Toguro's Vision */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-8">
            <h2 className="font-display text-5xl text-white uppercase italic border-l-4 border-toxic-green pl-6">A VISÃO DO TOGURO</h2>
            <div className="font-sans text-lg text-gray-400 space-y-4">
              <p>
                "Eu não construí uma mansão; eu construí um legado. O Goro da Mansão não é apenas mais um suplemento energético ou bebida de estilo de vida. É a manifestação líquida de uma promessa: nunca se contentar com a média."
              </p>
              <p>
                Da primeira repetição ao amanhecer até o último brinde no camarote VIP, Toguro idealizou uma marca que compreende a dualidade do indivíduo de alta performance. Você treina mais pesado que todos; você merece celebrar melhor que eles também.
              </p>
            </div>
            <Link to="/contato" className="inline-block bg-toxic-green text-black font-display text-3xl py-4 px-10 uppercase hover:brightness-110 active:scale-95 transition-all">
              FAÇA PARTE DO MOVIMENTO
            </Link>
          </div>
          <div className="md:col-span-5 relative">
            <div className="border border-gray-800 p-2 bg-[#111]">
              <img className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpztmnJ3c6x0_wrr9dU4Cvcdh0y76i6bq0oYc8mMqS8v_SNFgTfAeDOX3Pi2RqiingY8ZagkAOAvIYbGnch5ng-JooITCMf_C1f_H0lC7fJM3PCM50-fjRh6kz1YnEmI5uipRCmb5x37rbzyi9p-5NER5S2aNV39oar46wSo_WS8f3tzmXkL6OMSKe_q76kMb4-ZoOsuLHzXfqtoHoKbbJ7cAUV6hSEFjD9Wh8z2JHeZHXfr1dK70fT5asC8ieavYEk3dUvdZEE98" alt="Toguro" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-toxic-green text-black p-4 font-sans text-xs font-bold uppercase tracking-widest">
              EST. 2024
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Bento Grid */}
      <section className="bg-[#111] py-20">
        <div className="px-6 max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-5xl text-white uppercase mb-4">VALORES DA MARCA</h2>
            <div className="h-1 w-24 bg-toxic-green mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black border border-gray-800 p-10 flex flex-col items-center text-center space-y-6 hover:border-toxic-green transition-colors duration-500 group">
              <div className="w-16 h-16 rounded-full border-2 border-toxic-green flex items-center justify-center group-hover:bg-toxic-green transition-all duration-300">
                <Dumbbell className="text-toxic-green group-hover:text-black" size={32} />
              </div>
              <h3 className="font-display text-3xl text-white uppercase italic">PERFORMANCE</h3>
              <p className="font-sans text-base text-gray-400">Nenhuma concessão em potência. Desenvolvido para quem supera seus limites até quebrar o ferro.</p>
            </div>
            
            <div className="bg-black border border-gray-800 p-10 flex flex-col items-center text-center space-y-6 hover:border-electric-magenta transition-colors duration-500 group">
              <div className="w-16 h-16 rounded-full border-2 border-electric-magenta flex items-center justify-center group-hover:bg-electric-magenta transition-all duration-300">
                <PartyPopper className="text-electric-magenta group-hover:text-white" size={32} />
              </div>
              <h3 className="font-display text-3xl text-white uppercase italic">VIDA NOTURNA</h3>
              <p className="font-sans text-base text-gray-400">Domine o ambiente. Das áreas VIPs às luzes de neon, nós detemos o prestígio da elite noturna.</p>
            </div>
            
            <div className="bg-black border border-gray-800 p-10 flex flex-col items-center text-center space-y-6 hover:border-blue-500 transition-colors duration-500 group">
              <div className="w-16 h-16 rounded-full border-2 border-blue-500 flex items-center justify-center group-hover:bg-blue-500 transition-all duration-300">
                <ShieldCheck className="text-blue-500 group-hover:text-white" size={32} />
              </div>
              <h3 className="font-display text-3xl text-white uppercase italic">RESPONSABILIDADE</h3>
              <p className="font-sans text-base text-gray-400">O status de elite exige padrões de elite. Lideramos pelo exemplo, promovendo força com disciplina.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-black border-2 border-toxic-green p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-toxic-green/10 rotate-45 translate-x-16 -translate-y-16"></div>
          <h2 className="font-display text-5xl md:text-6xl text-white uppercase mb-6">PRONTO PARA <span className="text-toxic-green">ASCENDER</span>?</h2>
          <p className="font-sans text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Experimente a síntese definitiva de energia, performance e luxo. Entre no mundo do Goro da Mansão.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/colecao" className="bg-toxic-green text-black font-display text-3xl py-4 px-10 uppercase active:scale-95 transition-all hover:brightness-110">COMPRAR AGORA</Link>
            <Link to="/vip" className="border-2 border-toxic-green text-toxic-green font-display text-3xl py-4 px-10 uppercase hover:bg-toxic-green hover:text-black transition-all">ÁREA VIP</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
