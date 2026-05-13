import React from 'react';
import { Link } from 'react-router-dom';

export const Contact: React.FC = () => {
  return (
    <div className="flex-grow flex items-center justify-center py-20 px-6 relative z-10 min-h-[calc(100vh-80px)]">
      {/* Background Decorative Image (Subtle) */}
      <div className="fixed bottom-0 right-0 -z-10 opacity-20 pointer-events-none w-1/3 mt-[80px]">
        <img 
          className="grayscale" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRx0i-pM1hGS21y-wjGRaieEEs_GRLDho-GS_8gLuGQb4l1J8qYLpJCjy7rwN8CguJaaw1YN1Rloi1irxNj8dO6KmGZPW7Kt0fS5tr2jhlSkcf77NkTpKVRljCFei2Bd1JPQozwer2AyU09JU4wQfiBUCxZuXAwMl5zXUVB74nppTgbyLGvyDRNU5dMnhFgViUOSR6o7mAV-tbWTPbtz2Jzy4pK0vITOZ8bmjI7_42HCo6qW_Weqg9d21_a5GcZxMEsDjLlMtaOZ8"
          alt="High performance gym background" 
        />
      </div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* Visual Brand Column */}
        <div className="hidden md:block relative">
          <div className="absolute -inset-4 bg-toxic-green/10 blur-3xl rounded-full"></div>
          <div className="relative z-10 space-y-6">
            <h1 className="font-display text-7xl text-electric-magenta leading-none uppercase">
              FORJE<br/>SEU<br/><span className="text-toxic-green">LEGADO</span>
            </h1>
            <p className="font-sans text-lg text-gray-400 max-w-md">
              Junte-se ao esquadrão de elite. Tenha acesso ao estoque, ao radar e ao cofre. Isso não é apenas fitness — é prestígio de alta performance.
            </p>
            
            <div className="pt-6 flex gap-6">
              <div className="flex flex-col">
                <span className="font-display text-4xl text-toxic-green">15K+</span>
                <span className="font-sans text-xs font-bold text-gray-500 uppercase">MEMBROS</span>
              </div>
              <div className="w-px h-12 bg-gray-800"></div>
              <div className="flex flex-col">
                <span className="font-display text-4xl text-toxic-green">001</span>
                <span className="font-sans text-xs font-bold text-gray-500 uppercase">PRIORIDADE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Registration Form Card */}
        <div className="w-full max-w-md mx-auto">
          <div className="bg-[#111] border border-gray-800 p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-toxic-green"></div>
            
            <div className="mb-10">
              <h2 className="font-display text-4xl text-white uppercase tracking-tight">ENTRE PARA O ESQUADRÃO</h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="h-[2px] w-8 bg-toxic-green"></span>
                <span className="font-sans text-[10px] font-bold text-toxic-green uppercase tracking-widest">FASE 01: INTEGRAÇÃO</span>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2 group">
                <label className="font-sans text-xs font-bold text-gray-500 group-focus-within:text-toxic-green transition-colors uppercase tracking-widest">NOME COMPLETO</label>
                <input 
                  className="w-full bg-transparent border-0 border-b-2 border-gray-800 py-3 px-0 font-display text-2xl text-white placeholder:text-gray-700 focus:outline-none focus:border-toxic-green focus:ring-0 transition-all" 
                  placeholder="EX: VICTOR BRUNO" 
                  type="text" 
                />
              </div>
              
              <div className="space-y-2 group">
                <label className="font-sans text-xs font-bold text-gray-500 group-focus-within:text-toxic-green transition-colors uppercase tracking-widest">E-MAIL</label>
                <input 
                  className="w-full bg-transparent border-0 border-b-2 border-gray-800 py-3 px-0 font-display text-2xl text-white placeholder:text-gray-700 focus:outline-none focus:border-toxic-green focus:ring-0 transition-all" 
                  placeholder="SQUAD@GOROMANSAO.COM" 
                  type="email" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="font-sans text-xs font-bold text-gray-500 group-focus-within:text-toxic-green transition-colors uppercase tracking-widest">SENHA</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b-2 border-gray-800 py-3 px-0 font-display text-2xl text-white placeholder:text-gray-700 focus:outline-none focus:border-toxic-green focus:ring-0 transition-all" 
                    placeholder="••••••••" 
                    type="password" 
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="font-sans text-xs font-bold text-gray-500 group-focus-within:text-toxic-green transition-colors uppercase tracking-widest">CONFIRMAR SENHA</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b-2 border-gray-800 py-3 px-0 font-display text-2xl text-white placeholder:text-gray-700 focus:outline-none focus:border-toxic-green focus:ring-0 transition-all" 
                    placeholder="••••••••" 
                    type="password" 
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <div className="relative flex items-center">
                  <input 
                    className="w-5 h-5 bg-transparent border-2 border-gray-500 text-toxic-green rounded-none focus:ring-toxic-green focus:ring-offset-black" 
                    id="terms" 
                    type="checkbox" 
                  />
                </div>
                <label className="font-sans text-xs font-bold text-gray-400 cursor-pointer hover:text-white transition-colors" htmlFor="terms">
                  ACEITO OS <span className="text-toxic-green underline">TERMOS DE ELITE</span>
                </label>
              </div>

              <button 
                className="w-full bg-toxic-green text-black font-display text-3xl py-4 hover:brightness-110 active:scale-[0.98] transition-all uppercase mt-10 shadow-neon-green" 
                type="submit"
              >
                CADASTRAR
              </button>
            </form>

            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="w-full h-px bg-gray-800"></div>
              <p className="font-sans text-xs font-bold text-gray-500 uppercase tracking-widest">
                JÁ TEM CONTA? 
                <Link to="/login" className="text-toxic-green hover:underline ml-2">ENTRAR</Link>
              </p>
            </div>
          </div>

          {/* Strategic Accents */}
          <div className="mt-6 flex justify-between px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-toxic-green/40"></div>
              <div className="w-3 h-3 bg-toxic-green/20"></div>
              <div className="w-3 h-3 bg-toxic-green/10"></div>
            </div>
            <span className="font-sans text-[10px] font-bold text-gray-600 uppercase">CONEXÃO_CRIPTOGRAFADA_SEGURA</span>
          </div>
        </div>
      </div>
    </div>
  );
};
