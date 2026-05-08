import React from 'react';
import { Truck, Package, Globe, FileText, ShieldCheck, Mail, MessageSquare } from 'lucide-react';

export const Shipping: React.FC = () => {
  return (
    <div className="flex-grow pt-12 pb-32 max-w-[1200px] mx-auto px-6">
      
      {/* Hero Section */}
      <section className="mt-10 mb-20 relative h-[400px] flex items-center overflow-hidden rounded-xl border border-gray-800">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeWchxNgrpLc_wQko_FZhX9eYLmrGnQBirCs7JMkeoFdUOJ8tuMM4zVcIj6QvZAsVR1yvD--xU4gM8XwZX6VE5wu-Er2Vx6AZVg1_BXBVzOK7L9aNQRbrYNDs1aLDkWwLM_5X6prHRJs43pPD7YaAwjz6g3GOKEfT-42Keslb8ckaw4MllCy0F-Qp14jU8YTX2_JxTY_Oba02UvthF2C2B_MleOk4gSEOSiHzAxRbKLCXviMEVEo-2L3F2NXx89ruQoEfDDWKEe0w" 
            alt="Logistics Van"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>
        <div className="relative z-10 px-10 max-w-2xl">
          <span className="font-sans text-xs font-bold bg-electric-magenta/10 border border-electric-magenta text-electric-magenta px-2 py-1 mb-4 inline-block tracking-widest uppercase">TACTICAL ASSET MOVEMENT</span>
          <h2 className="font-display text-5xl md:text-6xl text-white uppercase mb-4 leading-none">Stealth Delivery</h2>
          <p className="font-sans text-lg text-gray-400 max-w-lg">Our logistical network operates under the radar to ensure your performance gear arrives with surgical precision. No delays, no excuses.</p>
        </div>
      </section>

      {/* Shipping Methods Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
        
        {/* VIP Express */}
        <div className="md:col-span-7 bg-[#111] p-10 flex flex-col justify-between group hover:border-electric-magenta/50 transition-all duration-300 border border-gray-800">
          <div>
            <div className="flex justify-between items-start mb-8">
              <Truck className="text-electric-magenta" size={48} />
              <span className="font-sans text-xs font-bold text-toxic-green tracking-widest uppercase">STATUS: PRIORITY</span>
            </div>
            <h3 className="font-display text-4xl text-white uppercase mb-2">24-48H VIP Express</h3>
            <p className="font-sans text-base text-gray-400 mb-10">Reserved for Elite Tier members. Rapid deployment of assets to your coordinates within two business days. Fully tracked and prioritized by our ground handlers.</p>
          </div>
          <div className="h-2 bg-gray-800 w-full overflow-hidden">
            <div className="h-full bg-toxic-green w-3/4 shadow-neon-green"></div>
          </div>
        </div>

        {/* Standard */}
        <div className="md:col-span-5 bg-[#111] p-10 border border-gray-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-8">
              <Package className="text-gray-500" size={48} />
              <span className="font-sans text-xs font-bold text-gray-500 tracking-widest uppercase">STATUS: ROUTINE</span>
            </div>
            <h3 className="font-display text-4xl text-white uppercase mb-2">Standard Shipping</h3>
            <p className="font-sans text-base text-gray-400">Reliable 3-5 day delivery window. Managed through our secure logistics partners for maximum efficiency.</p>
          </div>
          <button className="w-full bg-transparent border-2 border-electric-magenta text-electric-magenta py-4 font-display text-2xl uppercase mt-8 hover:bg-electric-magenta/10 transition-colors">View Timeline</button>
        </div>
      </div>

      {/* Tracking Section */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <span className="h-px flex-1 bg-gray-800"></span>
          <h2 className="font-display text-5xl text-white uppercase px-4">Track Your Stash</h2>
          <span className="h-px flex-1 bg-gray-800"></span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 rounded-full border-2 border-electric-magenta flex items-center justify-center mb-4 shadow-neon-magenta">
              <span className="font-display text-3xl text-electric-magenta leading-none">01</span>
            </div>
            <h4 className="font-display text-2xl text-white uppercase mb-2">Aquire ID</h4>
            <p className="font-sans text-sm text-gray-400">Retrieve your unique Mission ID from your deployment email.</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 rounded-full border-2 border-electric-magenta flex items-center justify-center mb-4 shadow-neon-magenta">
              <span className="font-display text-3xl text-electric-magenta leading-none">02</span>
            </div>
            <h4 className="font-display text-2xl text-white uppercase mb-2">Scan Intel</h4>
            <p className="font-sans text-sm text-gray-400">Input your ID into our secure terminal to decrypt live location data.</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 rounded-full border-2 border-electric-magenta flex items-center justify-center mb-4 shadow-neon-magenta">
              <span className="font-display text-3xl text-electric-magenta leading-none">03</span>
            </div>
            <h4 className="font-display text-2xl text-white uppercase mb-2">Intercept</h4>
            <p className="font-sans text-sm text-gray-400">Monitor movement until the package reaches your drop zone.</p>
          </div>
        </div>
        
        <div className="mt-8 bg-[#111] p-8 rounded-lg border-2 border-electric-magenta/20">
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              className="flex-1 bg-black border-b-2 border-gray-800 focus:border-electric-magenta focus:ring-0 text-white font-sans text-sm py-4 px-6 transition-all outline-none" 
              placeholder="ENTER MISSION ID (e.g., GORO-XXXX-772)" 
              type="text"
            />
            <button className="bg-electric-magenta text-white font-display text-2xl uppercase px-10 py-4 active:scale-95 duration-100">Decrypt Tracking</button>
          </div>
        </div>
      </section>

      {/* Global Deployment */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-20">
        <div>
          <span className="font-sans text-xs font-bold text-toxic-green mb-2 block tracking-widest">OPERATIONAL CAPACITY: WORLDWIDE</span>
          <h2 className="font-display text-5xl md:text-6xl text-white uppercase mb-8 leading-tight">Global Deployment</h2>
          <p className="font-sans text-lg text-gray-400 mb-8">We execute worldwide drops. Note that international orders may be subject to local customs decryption fees and inspections. Our logistics team handles the paperwork, but your local protocols apply.</p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 group">
              <Globe className="text-electric-magenta" size={24} />
              <span className="font-sans text-lg text-white group-hover:text-electric-magenta transition-colors">Cross-border clearance handling</span>
            </div>
            <div className="flex items-center gap-4 group">
              <FileText className="text-electric-magenta" size={24} />
              <span className="font-sans text-lg text-white group-hover:text-electric-magenta transition-colors">Automated customs documentation</span>
            </div>
            <div className="flex items-center gap-4 group">
              <ShieldCheck className="text-electric-magenta" size={24} />
              <span className="font-sans text-lg text-white group-hover:text-electric-magenta transition-colors">Insured international transit</span>
            </div>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-electric-magenta to-toxic-green rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-black rounded-xl overflow-hidden border border-gray-800">
            <img 
              className="w-full h-80 object-cover grayscale brightness-50" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVyO5a8Jc-tk7ENgcBxQEN8em17OJTx5VThJWIXv6X2Ur7iAnTGa-GlG963vORNCq7reebmBHKrHrAXlj5S46Uj6ai_aGRLxLy0-mhegTn5y4ikuSBVsLPewGbKvVN4rfGzqLxKT1hkOHVtswF2PWO8yXBzTCrij74rKPD20G3THXwUIlVUJM4EDA3ZT7qWbbjKxxo1r6U-R5HHKgBRFBA2G7b7YIlrvWnbNYJIq4F3qhQyYIXOvH81vsVEGkGoAYzR-0S0pxNn1I" 
              alt="Global Map"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
              <span className="font-sans text-xs font-bold tracking-widest text-electric-magenta uppercase">ACTIVE DROP ZONES: 142 COUNTRIES</span>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics Support */}
      <section className="bg-[#111] p-20 text-center relative overflow-hidden border border-gray-800">
        <h2 className="font-display text-5xl text-white uppercase mb-4 relative z-10">Logistics Support</h2>
        <p className="font-sans text-lg text-gray-400 mb-10 max-w-2xl mx-auto relative z-10">Issue with your deployment? Our concierge team is standing by to resolve any tactical errors in your shipment.</p>
        
        <div className="flex flex-col md:flex-row gap-8 justify-center relative z-10">
          <a href="#" className="flex items-center justify-center gap-4 bg-[#222] px-10 py-4 border border-gray-700 hover:border-electric-magenta transition-all group">
            <Mail className="text-electric-magenta" size={24} />
            <span className="font-display text-2xl uppercase text-white group-hover:text-electric-magenta">Contact HQ</span>
          </a>
          <a href="#" className="flex items-center justify-center gap-4 bg-[#222] px-10 py-4 border border-gray-700 hover:border-electric-magenta transition-all group">
            <MessageSquare className="text-electric-magenta" size={24} />
            <span className="font-display text-2xl uppercase text-white group-hover:text-electric-magenta">Live Terminal</span>
          </a>
        </div>
      </section>

    </div>
  );
};
