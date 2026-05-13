import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Login: React.FC = () => {
  return (
    <div className="flex-grow flex items-center justify-center min-h-[calc(100vh-80px)] py-12 px-6 relative z-10">
      
      {/* Background Image with Texture (Absolute positioning within the page) */}
      <div className="fixed inset-0 z-[-1] mt-[80px]"> {/* Offset for header */}
        <img 
          className="w-full h-full object-cover opacity-30 grayscale brightness-50" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIOqrhstEdteewg3UCgzAR6LDW9P9Ls7b3h5Rp_l6H9_BFD92mLD4sL-LWdZM1-G28u8VvCBLMECzfkfKQgRwbkC7u_IE5wKWhpGqqNJHLgrFFAmrPk5nGoOCr3lGVfJtugZgLtHXaTRTRdw8Q-5ynEeoG8AhoO-vthDBrsoS2-4TL70jBYL2I2HjpBe8TZ2-wdk06DNQ2jMDa_N6wbK-le2A1Yeo8HkJNAayRQ0-r9yYCQrXyoKT8UjmPhK7nI2zfgFet4Iyh8U0"
          alt="Gym background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>

      <div className="w-full max-w-md">
        {/* Login Card Container */}
        <div className="bg-[#111]/90 backdrop-blur-xl border border-gray-800 p-10 relative">
          
          {/* Branding Header */}

          <div className="mb-10 text-center">
            <h2 className="text-display font-display text-5xl uppercase text-white mb-2 leading-none">ACESSO ELITE</h2>
            <div className="h-1 w-12 bg-electric-magenta mx-auto"></div>
          </div>
          
          {/* Form Section */}
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            
            {/* Email Field */}
            <div className="group">
              <label className="block text-sans font-sans text-xs font-bold text-gray-500 mb-2 tracking-widest uppercase">E-MAIL</label>
              <div className="relative">
                <input 
                  className="w-full bg-black/50 border-b-2 border-gray-800 focus:border-electric-magenta text-white p-4 outline-none transition-all placeholder:text-gray-700 font-sans" 
                  placeholder="OPERATOR@ELITE.PRO" 
                  type="email"
                />
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-electric-magenta transition-all duration-300 group-focus-within:w-full shadow-neon-magenta"></div>
              </div>
            </div>
            
            {/* Password Field */}
            <div className="group">
              <label className="block text-sans font-sans text-xs font-bold text-gray-500 mb-2 tracking-widest uppercase">SENHA</label>
              <div className="relative">
                <input 
                  className="w-full bg-black/50 border-b-2 border-gray-800 focus:border-electric-magenta text-white p-4 outline-none transition-all placeholder:text-gray-700 font-sans" 
                  placeholder="••••••••" 
                  type="password"
                />
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-electric-magenta transition-all duration-300 group-focus-within:w-full shadow-neon-magenta"></div>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="mt-4">
              <button 
                className="w-full bg-toxic-green hover:brightness-110 text-black font-display text-2xl py-4 uppercase transition-all duration-200 transform active:scale-95 shadow-neon-green" 
                type="submit"
              >
                ENTRAR
              </button>
            </div>
            
            {/* Secondary Options */}
            <div className="flex justify-between items-center mt-4">
              <a className="text-sans font-sans text-xs font-bold text-gray-500 hover:text-electric-magenta transition-colors uppercase" href="#">ESQUECEU A SENHA?</a>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-toxic-green shadow-neon-green"></span>
                <span className="text-sans font-sans text-[10px] font-bold text-toxic-green uppercase">Status: Online</span>
              </div>
            </div>
          </form>
        </div>
        
        {/* Bottom Navigation Link */}
        <div className="mt-10 text-center flex flex-col gap-4">
          <p className="text-sans font-sans text-xs font-bold text-gray-500 uppercase tracking-widest">AINDA NÃO É ELITE?</p>
          <Link to="/contato" className="group inline-flex items-center justify-center gap-2">
            <span className="text-display font-display text-2xl text-white group-hover:text-electric-magenta transition-colors uppercase">ENTRAR PARA O ESQUADRÃO</span>
            <ArrowRight className="text-electric-magenta group-hover:translate-x-2 transition-transform" size={24} />
          </Link>
          <div className="mt-4">
            <Link to="/contato" className="text-sans font-sans text-xs font-bold text-gray-600 border-b border-gray-800 hover:text-gray-400 transition-colors uppercase">CRIAR CONTA</Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements for Aggressive Aesthetic */}
      <div className="fixed top-1/4 -right-12 w-64 h-64 bg-electric-magenta/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed bottom-1/4 -left-12 w-64 h-64 bg-toxic-green/5 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
};
