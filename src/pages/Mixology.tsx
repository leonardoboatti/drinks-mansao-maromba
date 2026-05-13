import React from 'react';
import { ArrowRight } from 'lucide-react';

const recipes = [
  {
    id: 'neon-surge',
    name: 'NEON SURGE',
    time: '3 MIN',
    description: '"Combustível pré-festa com uma dose pesada de intensidade."',
    base: 'GORO ORIGINAL',
    category: 'BOOST DE ENERGIA',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABV33tbwo3kpWWDiEi5rSxyb4II3kY52a-Z5_RF48lV1vBgfF3iWvetclmO4qgIh6H1DISqlW_spqY-Jz7hkFsfcMe5PwkksLEUoDywBuVSZkB2VFpCWjCzK7E7VciVxS5cA82hkzBDQGgbwSpgnx7_RNSe23UGyQnd7ulaHssTBE8DIUN8p54h65wtnE_g-Ywa98B2wR3t235N1v8Ycxlo3_JjSsNlH2E6KdQ1M1cn4CIvQpkijutJEkzvhhNctHCT8S4smzS6xQ'
  },
  {
    id: 'midnight-pump',
    name: 'MIDNIGHT PUMP',
    time: '5 MIN',
    description: '"O drink noturno definitivo para quem busca alta performance."',
    base: 'GORO BLACK',
    category: 'NOITE FORA',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMY94snOXbAhv0Xj_1JeLMIL-FvOH64eHE9OOvnfDHfIgks9awwjSoz5gVqouhopycMM2rVZLm17uETUX1fEhyVQFq6FiLVFJPgy4YRPI-sgB5L4e64vh-ZyNFcvPL9YXUeo07JjHP3aMGWXjl-BQPYXlVpWJVgGsuazTrBpiBIPEF6HBd8LTtnVuuPnz0DB11k_T1hC-JW4DT1A9nVQTgoZD_6Js32RQ5RxJS1vfRrusLnA-MHcCMvB4SZpLI4pdQsM1fmaDMAOg'
  },
  {
    id: 'iron-martini',
    name: 'IRON MARTINI',
    time: '4 MIN',
    description: '"Drink de recuperação afiado, gelado e calculado."',
    base: 'GORO PURE',
    category: 'PÓS-TREINO',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD25XdBkU0TwNXE7SAt3yTc7KMReGXmozQ-BhvaraHuFblnaLCuYRBWHXKZGsmaDu7JOROqMOvXkRqe0f1zabwlojJztvigPfGX2NhEzcQ0cXfpD_TniOD-ylH1XJeN6HbVHNAsrEPKppBff0YzkCEiAXtxHvm6mIwx6Zyr2oe9DMVOQL8xVsBGvBMbvXc4KXLO6Ey9osakwUQZpUmRhxzArZtt5JeXaEtEhE5qr1LnCvYm8KwnKlMmyuLQ-F43J1twGMMJCJCiATU'
  },
  {
    id: 'circuit-sour',
    name: 'CIRCUIT SOUR',
    time: '3 MIN',
    description: '"Uma variação de alta octanagem de um sour clássico."',
    base: 'GORO ORIGINAL',
    category: 'BOOST DE ENERGIA',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBODeaq2zfDy1t-1NE-58gAfCOdbVfJq8wKHN_Att3R54_AMyNWN-3ti8PjH_ec3wJOIyQUg6d1BTQwkFidc7-9JlGGU3NMJ_YXz3X_KxEt7fLSOqJC1gPRZuT8iyajrbnBJ0hAfUbvAKcAJMzkBiwh5d0sd95--Q5X-e4mrZrSpLidDxeAXlx103ukAt1y3mMOOBPvr7vwzgZ8UZZaLiAyVZ0l1sdvpE7Z8_cZA8tJWy7Vec3KciuKdXWIYZGnIejc1SX9dN2JzNo'
  },
  {
    id: 'carbon-mule',
    name: 'CARBON MULE',
    time: '4 MIN',
    description: '"Gelado, marcante e bate como uma série pesada."',
    base: 'GORO BLACK',
    category: 'NOITE FORA',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAAIqZ14MSM1sLlGSB2YyJxwmpQnyqwLpYi3_q4QGBNm-UigW8ai_kSvaDPBldkgC6GPGRUAvSg5k24HTzh3lSZCCUvW7suqAgtyBq1_N4tqBr6_08FC6xxQEksIZde9dtbPzCOJGGm8s-sxsprolWoATKffbz0DKNnF25zbfr9D1j5MfqTkryk8kUnM-qnwtYQ-0s1Q4wlct9xeTDjLpUTJ1ezMHUmLox-VQFWAkKVlZqY9mlQ4-j7j_TTUDjHY9qz7_lZNL_4zk'
  },
  {
    id: 'velvet-rep',
    name: 'VELVET REP',
    time: '6 MIN',
    description: '"Finalização suave para o merecido descanso pós-treino."',
    base: 'GORO PURE',
    category: 'PÓS-TREINO',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD839WAWp_rbVzPv_hYGmCM_IqKtnwNRdloAJweSbCkp-vXctzlhuiYxbIwaVUddbK8ttxfIvMC4BZrTYFDpS6VyhoFPI_fGxJIQ07AhEfecNygnMyyGyJE8G2i7CvNjmoMgc7-8YaGokBh3KGiNOCPVE2jh0_0ZQs3FtNm14WIAUYjKiYS1gnT6-bMOwL8LGJtR5lz5HBatjxWcabQxjQXuwHpSTiWlgUTtKOsif36lSkRHdzwoehXx7nnsK6GqW8oGgGVClrTiA8'
  }
];

export const Mixology: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-32 min-h-screen">
      {/* Hero Section */}
      <section className="mb-20 relative overflow-hidden rounded-xl border border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        <img 
          className="absolute inset-0 w-full h-full object-cover opacity-60" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWKVQf_hnjhDdIIAVfU8JeTpfskUtwWmUJUREermOzmLlvWKNqZDle-MVZWs_KWMZYb2WdIvdaeD3k4kIxbxjk2GcOSi3v_ccHRT8Re0ZgAmzmoOcptTRBcfQGW2Ur5oi4WqMtnrx60sAkPN-FHrHrjguKMPkkYZROm0frBk96utByOW54EZ78yYZepAfD0kRQbc709f1eUwWAj93A4rw1OR_hIfXFFITS_h9ziPHNsBf3pVduxWm65Z4HnNyqgyYtXHPNYt7MUhU"
          alt="Mixologia Fundo"
        />
        <div className="relative z-20 py-20 px-8 md:px-12 max-w-2xl">
          <span className="font-sans text-xs font-bold text-circuit-green mb-4 block uppercase tracking-[0.3em]">RECEITAS EXCLUSIVAS</span>
          <h2 className="font-display text-5xl md:text-7xl text-white uppercase mb-4 leading-none">MIXOLOGIA ELITE</h2>
          <p className="font-sans text-lg text-gray-400 mb-8">Maximize sua performance social com nossas receitas exclusivas de coquetéis de alta octanagem e sem cafeína.</p>
          <div className="flex gap-4">
            <button className="bg-electric-magenta text-white font-display text-2xl uppercase px-8 py-4 active:scale-95 transition-transform shadow-neon-magenta">EXPLORAR TODAS</button>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="mb-12 flex flex-wrap gap-4 items-center justify-center md:justify-start">
        <button className="font-sans text-xs font-bold border-2 border-electric-magenta text-electric-magenta px-6 py-2 bg-electric-magenta/10 tracking-widest uppercase">TODAS AS RECEITAS</button>
        <button className="font-sans text-xs font-bold border-2 border-gray-800 text-gray-400 px-6 py-2 hover:border-electric-magenta hover:text-electric-magenta transition-all tracking-widest uppercase">Boost de Energia</button>
        <button className="font-sans text-xs font-bold border-2 border-gray-800 text-gray-400 px-6 py-2 hover:border-electric-magenta hover:text-electric-magenta transition-all tracking-widest uppercase">Noite Fora</button>
        <button className="font-sans text-xs font-bold border-2 border-gray-800 text-gray-400 px-6 py-2 hover:border-electric-magenta hover:text-electric-magenta transition-all tracking-widest uppercase">Pós-Treino</button>
      </section>

      {/* Recipe Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map(recipe => (
          <div key={recipe.id} className="bg-black/40 backdrop-blur-md border border-gray-800 flex flex-col group cursor-pointer hover:border-electric-magenta transition-colors">
            <div className="h-64 overflow-hidden relative">
              <div className="absolute top-4 left-4 z-10">
                <span className="font-sans text-xs font-bold bg-[#111] text-electric-magenta px-2 py-1 border border-electric-magenta/50">{recipe.category}</span>
              </div>
              <img 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                src={recipe.image}
                alt={recipe.name}
              />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-display text-2xl text-white uppercase">{recipe.name}</h3>
                <span className="font-sans text-xs font-bold text-gray-400">{recipe.time}</span>
              </div>
              <p className="font-sans text-base text-gray-400 mb-6 italic">{recipe.description}</p>
              <div className="mt-auto flex justify-between items-center">
                <span className="font-sans text-[10px] font-bold text-circuit-green border border-circuit-green/30 px-2 py-1 rounded">BASE: {recipe.base}</span>
                <ArrowRight className="text-electric-magenta group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Newsletter CTA */}
      <section className="mt-20 p-12 bg-black/40 backdrop-blur-md flex flex-col md:flex-row justify-between items-center gap-8 border-2 border-electric-magenta/20">
        <div className="text-center md:text-left">
          <h2 className="font-display text-3xl text-electric-magenta uppercase mb-2">NUNCA PERCA UM MIX</h2>
          <p className="font-sans text-base text-gray-400">Inscreva-se para receber receitas secretas diretamente do cofre da Mansão.</p>
        </div>
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <input 
            className="bg-[#111] border-0 border-b-2 border-gray-800 focus:ring-0 focus:border-electric-magenta text-white w-full md:w-64 px-4 py-2 outline-none font-sans" 
            placeholder="SEU E-MAIL" 
            type="email"
          />
          <button className="bg-electric-magenta text-white font-display text-xl uppercase px-8 py-3 active:scale-95 transition-transform whitespace-nowrap shadow-neon-magenta">ENTRAR NO COFRE</button>
        </div>
      </section>
    </div>
  );
};
