import React, { useState } from 'react';
import { CheckCircle2, Lock, Shield } from 'lucide-react';

export const Terms: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>('terms');

  return (
    <div className="flex-grow pt-12 pb-20 px-6 max-w-4xl mx-auto">
      
      {/* Hero Section */}
      <section className="mb-10 text-center">
        <span className="font-sans text-xs font-bold text-toxic-green tracking-widest uppercase mb-2 block">Security & Compliance</span>
        <h2 className="font-display text-5xl md:text-6xl text-white uppercase mb-4">LEGAL PROTOCOLS</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[2px] w-12 bg-gray-800"></div>
          <p className="font-sans text-xs font-bold text-gray-500 uppercase">Last Updated: OCT 24, 2024</p>
          <div className="h-[2px] w-12 bg-gray-800"></div>
        </div>
      </section>

      {/* Toggle Tabs */}
      <div className="flex flex-col md:flex-row gap-2 bg-[#111] p-2 rounded-lg mb-10 border border-gray-800">
        <button 
          onClick={() => setActiveTab('terms')}
          className={`flex-1 py-4 font-display text-2xl text-center rounded-lg transition-all duration-300 ${activeTab === 'terms' ? 'bg-electric-magenta text-white' : 'text-gray-500 hover:text-white'}`}
        >
          TERMS OF SERVICE
        </button>
        <button 
          onClick={() => setActiveTab('privacy')}
          className={`flex-1 py-4 font-display text-2xl text-center rounded-lg transition-all duration-300 ${activeTab === 'privacy' ? 'bg-electric-magenta text-white' : 'text-gray-500 hover:text-white'}`}
        >
          PRIVACY POLICY
        </button>
      </div>

      {/* Content Shell */}
      <div className="space-y-10">
        
        {/* Section 01 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            01
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Elite Membership & Age Restriction</h3>
          <p className="font-sans text-lg text-gray-400 mb-6">
            Access to GORO DA MANSÃO digital platforms and physical supplement distribution is strictly reserved for individuals aged <span className="text-toxic-green font-bold">18 years or older</span>. By proceeding, you certify that you meet this requirement. Performance-enhancing products and protocols are intended for mature users committed to high-intensity training schedules.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <CheckCircle2 className="text-toxic-green mt-1 flex-shrink-0" size={20} />
              <span className="text-gray-300 font-sans text-base">Identity verification may be required for VIP stash access.</span>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle2 className="text-toxic-green mt-1 flex-shrink-0" size={20} />
              <span className="text-gray-300 font-sans text-base">Account sharing across multiple users is strictly prohibited.</span>
            </li>
          </ul>
        </article>

        {/* Section 02 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            02
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Performance Claims Disclaimer</h3>
          <p className="font-sans text-lg text-gray-400 mb-6">
            The "Elite Performance" branding and product descriptions represent our commitment to the highest quality ingredients. However, <span className="italic">individual results vary</span>. Supplements are not a substitute for a balanced diet and rigorous exercise.
          </p>
          <div className="p-4 bg-black border-l-4 border-electric-magenta">
            <p className="font-sans text-xs font-bold text-white uppercase">WARNING: Consult with a medical professional before beginning any high-intensity supplement regimen or RADAR-listed workout program.</p>
          </div>
        </article>

        {/* Section 03 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            03
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Membership Data Handling</h3>
          <p className="font-sans text-lg text-gray-400 mb-6">
            Your data is stored in the VAULT. We collect performance metrics, purchase history, and biometrics only to enhance your personalized GORO experience. We do not sell your data to third-party marketing entities.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 p-4 border border-gray-800 bg-[#222]">
              <Lock className="text-electric-magenta" size={24} />
              <span className="font-sans text-xs font-bold uppercase text-white">Encryption: AES-256</span>
            </div>
            <div className="flex items-center gap-4 p-4 border border-gray-800 bg-[#222]">
              <Shield className="text-electric-magenta" size={24} />
              <span className="font-sans text-xs font-bold uppercase text-white">Privacy: Zero-Share Policy</span>
            </div>
          </div>
        </article>

        {/* Section 04 */}
        <article className="bg-[#111] border border-gray-800 p-10 relative">
          <div className="absolute top-0 left-0 bg-toxic-green text-black px-4 py-1 font-sans text-sm font-bold">
            04
          </div>
          <h3 className="font-display text-3xl text-white mb-4 mt-2 uppercase">Refunds & Stash Integrity</h3>
          <p className="font-sans text-lg text-gray-400">
            Due to the consumable nature of our supplements, all sales are final once the security seal is breached. For digital programs in the RADAR or VAULT sections, refunds are eligible only within 24 hours of purchase if the content has not been downloaded.
          </p>
        </article>

      </div>

      {/* Call to Action */}
      <section className="mt-20 border-t-2 border-gray-800 pt-10">
        <div className="flex flex-col items-center text-center">
          <h4 className="font-display text-3xl uppercase text-white mb-6">Questions regarding the protocol?</h4>
          <button className="w-full max-w-md bg-electric-magenta text-white font-display text-3xl py-4 px-10 uppercase transition-transform active:scale-95 duration-150">
            CONTACT COMMAND CENTER
          </button>
        </div>
      </section>

    </div>
  );
};
