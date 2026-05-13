import React, { useState } from 'react';
import { CheckCircle2, Lock, Shield } from 'lucide-react';

export const Terms: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>('terms');

  return (
    <div className="flex-grow pt-12 pb-20 px-6 max-w-4xl mx-auto">
      
      {/* Hero Section */}
      <section className="mb-10 text-center">
        <span className="font-sans text-xs font-bold text-toxic-green tracking-widest uppercase mb-2 block">Segurança e Conformidade</span>
        <h2 className="font-display text-5xl md:text-6xl text-white uppercase mb-4">PROTOCOLOS LEGAIS</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[2px] w-12 bg-gray-800"></div>
          <p className="font-sans text-xs font-bold text-gray-500 uppercase">Última Atualização: 24 OUT, 2024</p>
          <div className="h-[2px] w-12 bg-gray-800"></div>
        </div>
      </section>

      {/* Toggle Tabs */}
      <div className="flex flex-col md:flex-row gap-2 bg-[#111] p-2 rounded-lg mb-10 border border-gray-800">
        <button 
          onClick={() => setActiveTab('terms')}
          className={`flex-1 py-4 font-display text-2xl text-center rounded-lg transition-all duration-300 ${activeTab === 'terms' ? 'bg-electric-magenta text-white' : 'text-gray-500 hover:text-white'}`}
        >
          TERMOS DE SERVIÇO
        </button>
        <button 
          onClick={() => setActiveTab('privacy')}
          className={`flex-1 py-4 font-display text-2xl text-center rounded-lg transition-all duration-300 ${activeTab === 'privacy' ? 'bg-electric-magenta text-white' : 'text-gray-500 hover:text-white'}`}
        >
          POLÍTICA DE PRIVACIDADE
        </button>
      </div>

      {/* Content Shell */}
      <div className="space-y-10">
        
        {/* Section 01 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            01
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Assinatura Elite e Restrição de Idade</h3>
          <p className="font-sans text-lg text-gray-400 mb-6">
            O acesso às plataformas digitais do GORO DA MANSÃO e à distribuição de suplementos físicos é estritamente reservado a indivíduos com <span className="text-toxic-green font-bold">18 anos ou mais</span>. Ao prosseguir, você certifica que atende a este requisito. Produtos e protocolos focados em performance são destinados a usuários maduros e comprometidos com rotinas de treinos de alta intensidade.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <CheckCircle2 className="text-toxic-green mt-1 flex-shrink-0" size={20} />
              <span className="text-gray-300 font-sans text-base">Verificação de identidade pode ser exigida para acesso ao estoque VIP.</span>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle2 className="text-toxic-green mt-1 flex-shrink-0" size={20} />
              <span className="text-gray-300 font-sans text-base">O compartilhamento de contas entre vários usuários é estritamente proibido.</span>
            </li>
          </ul>
        </article>

        {/* Section 02 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            02
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Aviso de Alegações de Performance</h3>
          <p className="font-sans text-lg text-gray-400 mb-6">
            As descrições e a marca "Performance de Elite" representam nosso compromisso com ingredientes da mais alta qualidade. No entanto, os <span className="italic">resultados individuais podem variar</span>. Os suplementos não substituem uma dieta balanceada e exercícios rigorosos.
          </p>
          <div className="p-4 bg-black border-l-4 border-electric-magenta">
            <p className="font-sans text-xs font-bold text-white uppercase">AVISO: Consulte um profissional médico antes de iniciar qualquer regime de suplementação de alta intensidade ou programa de treinos listado no RADAR.</p>
          </div>
        </article>

        {/* Section 03 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            03
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Tratamento de Dados dos Membros</h3>
          <p className="font-sans text-lg text-gray-400 mb-6">
            Seus dados são mantidos no COFRE. Coletamos métricas de performance, histórico de compras e biometria apenas para aprimorar sua experiência personalizada com o GORO. Não comercializamos seus dados com entidades terceiras de marketing.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 p-4 border border-gray-800 bg-[#222]">
              <Lock className="text-electric-magenta" size={24} />
              <span className="font-sans text-xs font-bold uppercase text-white">Criptografia: AES-256</span>
            </div>
            <div className="flex items-center gap-4 p-4 border border-gray-800 bg-[#222]">
              <Shield className="text-electric-magenta" size={24} />
              <span className="font-sans text-xs font-bold uppercase text-white">Privacidade: Zero Compartilhamento</span>
            </div>
          </div>
        </article>

        {/* Section 04 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            04
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Reembolsos e Integridade do Estoque</h3>
          <p className="font-sans text-lg text-gray-400">
            Devido à natureza consumível de nossos suplementos, todas as vendas são finais após a violação do lacre de segurança. Para programas digitais no RADAR ou COFRE, o reembolso só é elegível nas primeiras 24 horas da compra, desde que o conteúdo não tenha sido baixado.
          </p>
        </article>

      </div>

      {/* Call to Action */}
      <section className="mt-20 border-t-2 border-gray-800 pt-10">
        <div className="flex flex-col items-center text-center">
          <h4 className="font-display text-3xl uppercase text-white mb-6">Dúvidas sobre os protocolos legais?</h4>
          <button className="w-full max-w-md bg-electric-magenta text-white font-display text-3xl py-4 px-10 uppercase transition-transform active:scale-95 duration-150">
            FALAR COM A CENTRAL DE COMANDO
          </button>
        </div>
      </section>

    </div>
  );
};
