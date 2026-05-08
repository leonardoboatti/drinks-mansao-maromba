import React from 'react';
import { Link } from 'react-router-dom';

import { Share2, PlayCircle, Camera } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black w-full border-t-4 border-electric-magenta">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-12 max-w-7xl mx-auto">
        <div className="md:col-span-2">
          <div className="font-display text-4xl text-electric-magenta uppercase italic mb-4">GORO DA MANSÃO</div>
          <p className="font-sans text-base text-gray-400 max-w-sm mb-6">
            A marca definitiva para quem vive intensamente. Do treino à festa, sem desculpas, sem limites. Performance é nosso estilo de vida.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 border border-gray-800 flex items-center justify-center hover:bg-electric-magenta hover:text-white transition-all text-gray-400">
              <Share2 size={20} />
            </a>
            <a href="#" className="w-12 h-12 border border-gray-800 flex items-center justify-center hover:bg-electric-magenta hover:text-white transition-all text-gray-400">
              <PlayCircle size={20} />
            </a>
            <a href="#" className="w-12 h-12 border border-gray-800 flex items-center justify-center hover:bg-electric-magenta hover:text-white transition-all text-gray-400">
              <Camera size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-sans text-xs font-bold text-electric-magenta uppercase mb-4">NAVIGATE</h4>
          <ul className="space-y-2">
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/colecao">SHOP</Link></li>
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/sobre">STORY</Link></li>
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/mixology">MIXOLOGY</Link></li>
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/vip">VIP LOUNGE</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-sans text-xs font-bold text-electric-magenta uppercase mb-4">LEGAL</h4>
          <ul className="space-y-2">
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/faq">FAQ</Link></li>
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/terms">TERMS</Link></li>
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/shipping">SHIPPING</Link></li>
            <li><Link className="font-sans text-base text-gray-400 hover:text-electric-magenta transition-colors uppercase" to="/contato">CONTACT</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-4 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-sans text-xs font-bold text-gray-400">© 2024 GORO DA MANSÃO. FOR THE ELITE ONLY.</span>
        <span className="font-sans text-[10px] font-bold text-gray-400/50">BEBA COM RESPONSABILIDADE. +18 APENAS.</span>
      </div>
    </footer>
  );
};
