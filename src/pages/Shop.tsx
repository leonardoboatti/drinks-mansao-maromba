import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Star, Award, ShoppingBag } from 'lucide-react';

const shopProducts = [
  {
    id: 'electric-lime',
    name: 'ELECTRIC LIME',
    price: 49.99,
    oldPrice: 59.99,
    description: 'Pré-Treino de Alta Performance / Pack com 12',
    badge: 'Mais Vendido',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCELSGW4cXVwoPshKcocnaUZS_GApIomLrhVP1R3Iv-q4hSV0598yhhbbOtscYHMmxm16lwV-MWRdW39afcWsWoDVxPOKy2SylP9lZmZ6P7lebG_BWtAXzfVSEsknemuCSaLnz9Y0AmoVFnPy-x4beoIm6ipFLWyx88cr0kcudXxWe8pE2IeJV71hLu7v_O0LiSVHT7pvhM0uqTwpPDuDRbIv7xNUl-oEVpWHUTfX7LOBN5ArnFqcnm-CJAJs7gh4F0YHfKxLbfbE'
  },
  {
    id: 'mansao-party-kit',
    name: 'MANSÃO PARTY KIT',
    price: 89.99,
    description: 'Kit Mix Definitivo / Pack com 24',
    badge: 'Kit Elite',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGjwiL9hilKJJfEOy6yTW58C_zvYJ2MnjniU8WbT0cOIdd36cBATtXT-i7yQIMJPPGLzQOpASsaoNU_SO6itNAZbehOfEo8itDjcNL_os_12OlKlx3QVwAbtbzfpPReUbPK-9Gy6SF-I8m9Lvm796iGNoYEwmXSbodLhZQ8Y4Z_3IeqkK3ddSlJ1zDq0H0z_puZzakzuUWgK63xGMRsZ1KEHjmd1ANJniq3oL6NPRhJ4bTlaZnZgnpqLRd6XgT7B2IdWMuvbvLu0k'
  },
  {
    id: 'midnight-berry',
    name: 'MIDNIGHT BERRY',
    price: 34.99,
    description: 'Recuperação com Infusão de Nitrogênio / Pack com 6',
    badge: 'Limitado',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsftlQb7zY0ZVSROWQv9ejTLCthIZPQaaFRkNuKqQDr5MgQJqHTgVlk2uolB_HVb1u4mqH9zTw_vtCQV5mSpfsMEn6q4rmcq5UZeSK5LtHLqIbW2Ym8NuqQzl8yYZaNDmtI2MlcvjkP4KgLzU17c9x6EG6_YlAqLzAFoBIsEgpCmI-NTKkxpyLtdE4YIW7Fg4Cwe3JtjpYbU6IBQsTyDvWNNMAPYwehpJxvRGXsO59RtXZpIPYosuombm7xJ-kkIAxDjfF_VpSb9E'
  },
  {
    id: 'shaker-elite-gold',
    name: 'SHAKER ELITE GOLD',
    price: 39.99,
    description: 'Aço Inox com Isolamento Parede Dupla',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj2iZKyoSZv-U3c6ZTFEhq3nKLRtMEj4Es3Z5yTMlk1-idAoX5CLSDjIhUwx-l4k0g14b0cAVhPGGwU2BTUxJ1BD12giKaWWjSD0-7n5RxcrtomB9NbyER5va6pwKzvOP3ZaFjpbD8VLFHV5jELTXNyHvOpl_hM9oxXxpd41ucoXh7j5YZ8ud300jyxShgSlUZrZl9EkSrb9Qiwwg2lhsPyBShblUHPlRftlPP1Vnw9Lv17mKTcXASCF3H44MeKIdmZGdVb-V2Iuo'
  },
  {
    id: 'blood-orange',
    name: 'BLOOD ORANGE',
    price: 54.99,
    description: 'Performance com Aminoácidos / Pack com 12',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5mAv-fbnom2An9ZJAu0ts-M53ZMKhgGuAPxQXe4GoK4w01MqrkZqFu8zJkESMysHVArSaXwYE3GGYYFkewyjPSrOBKXOpDmfBI5QcwSGB-24uEnrzRxUt0Jsh58hKA0NloU8MxDoMKj9S84eBZw0Xnkavg6j9OWOvtb7x2_1PWH07dsjnCrtdcXY8itaIOPVjU1HrzqEp3GFo_AACHN6IVQbhwOWHoAdgtXm-rd_pkO3P64GJ4Az3F0c6v9vEjFdobiD7Q9KE5XY'
  },
  {
    id: 'trio-performance',
    name: 'TRIO PERFORMANCE',
    price: 19.99,
    description: 'Kit Degustação / 3 Sabores',
    badge: 'Novidade',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCq2AkJZRXtU_iUBGSOk1RjCR9u3J2ermPT8JlUj_t7pd6Kjq5dbqFMPcURi5sA_E9Aav7iaFEPJlhEkOtWpmxKcPkjTR0LptFRrPGqU18JLKpAOAARzPKJs78YiTpY4Dctnvhiw2ngAjWwWrvssf7jIuzVsF05WodloSY7cPctns0YKXGKSJMUwkY-uq1MLjFSFO8_uSaqJNj_b-45nrR7wkzcaa1Q6n4_4r2G_dbzJKkel-hMAINL-1dwKiZccn0dd5m-HDenr-c'
  }
];

export const Shop: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filter */}
      <aside className="w-full md:w-80 flex-shrink-0 flex flex-col gap-8">
        <div className="bg-[#111] border border-gray-800 p-6">
          <h2 className="font-display text-3xl text-electric-magenta mb-6">FILTROS</h2>
          
          {/* Category Section */}
          <div className="mb-8">
            <p className="font-sans text-xs text-electric-magenta mb-4 uppercase font-bold">CATEGORIA</p>
            <div className="flex flex-col gap-2">
              <button className="flex items-center justify-between p-2 bg-electric-magenta text-white font-bold italic uppercase group">
                <span>Lançamentos</span>
                <Flame size={20} />
              </button>
              <button className="flex items-center justify-between p-2 text-gray-400 hover:bg-gray-800 transition-all group font-bold">
                <span>Mais Vendidos</span>
                <Star size={20} />
              </button>
              <button className="flex items-center justify-between p-2 text-gray-400 hover:bg-gray-800 transition-all group font-bold">
                <span>Edição Limitada</span>
                <Award size={20} />
              </button>
              <button className="flex items-center justify-between p-2 text-gray-400 hover:bg-gray-800 transition-all group font-bold">
                <span>Acessórios</span>
                <ShoppingBag size={20} />
              </button>
            </div>
          </div>

          {/* Flavor Filter */}
          <div className="mb-8">
            <p className="font-sans text-xs text-electric-magenta mb-4 uppercase font-bold">PERFIL DE SABOR</p>
            <div className="grid grid-cols-1 gap-2">
              {['Electric Lime', 'Midnight Berry', 'Blood Orange Gold', 'Pure Anarchy (Sem Sabor)'].map(flavor => (
                <label key={flavor} className="flex items-center gap-4 cursor-pointer group">
                  <input className="w-5 h-5 bg-[#222] border-2 border-gray-800 accent-electric-magenta" type="checkbox" />
                  <span className="font-sans text-base text-white group-hover:text-electric-magenta transition-colors">{flavor}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Pack Size */}
          <div className="mb-8">
            <p className="font-sans text-xs text-electric-magenta mb-4 uppercase font-bold">TAMANHO</p>
            <div className="grid grid-cols-2 gap-2">
              <button className="border border-gray-800 py-2 px-4 font-sans text-xs font-bold hover:border-electric-magenta hover:text-electric-magenta transition-all">PACK COM 6</button>
              <button className="border border-gray-800 py-2 px-4 font-sans text-xs font-bold hover:border-electric-magenta hover:text-electric-magenta transition-all">PACK COM 12</button>
              <button className="border border-electric-magenta py-2 px-4 font-sans text-xs font-bold bg-electric-magenta/10 text-electric-magenta">PACK COM 24</button>
              <button className="border border-gray-800 py-2 px-4 font-sans text-xs font-bold hover:border-electric-magenta hover:text-electric-magenta transition-all">KIT FESTA</button>
            </div>
          </div>
        </div>

        {/* VIP Promo Card */}
        <div className="bg-[#222] p-8 border border-electric-magenta relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-electric-magenta/10 blur-3xl rounded-full"></div>
          <h3 className="font-display text-4xl text-electric-magenta italic uppercase leading-tight mb-2">ÁREA VIP</h3>
          <p className="font-sans text-base text-gray-400 mb-6">Tenha acesso antecipado aos lançamentos e 20% de desconto exclusivo.</p>
          <Link to="/vip" className="block text-center w-full bg-electric-magenta text-white py-4 font-display text-2xl uppercase tracking-widest hover:scale-[1.02] transition-transform shadow-neon-magenta">SEJA VIP AGORA</Link>
        </div>
      </aside>

      {/* Product Grid */}
      <div className="flex-1">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="font-display text-6xl text-white uppercase leading-none">A COLEÇÃO</h1>
            <p className="font-sans text-lg text-gray-400 mt-2">Alimente seu domínio. Compre a linha de alta performance da elite.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans text-xs font-bold text-gray-400">ORDENAR POR:</span>
            <select className="bg-black border-b-2 border-gray-800 text-electric-magenta font-sans text-xs font-bold focus:border-electric-magenta outline-none py-2 pr-6 uppercase cursor-pointer">
              <option>MAIS PROCURADOS</option>
              <option>MAIS RECENTES</option>
              <option>PREÇO: MAIOR PARA MENOR</option>
              <option>PREÇO: MENOR PARA MAIOR</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shopProducts.map((product) => (
            <div key={product.id} className="bg-[#111] border border-gray-800 overflow-hidden group transition-all duration-300 hover:border-electric-magenta flex flex-col">
              <div className="aspect-square relative overflow-hidden bg-black">
                <img 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={product.image}
                />
                {product.badge && (
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    <span className="font-sans text-xs font-bold bg-electric-magenta/10 text-electric-magenta border border-electric-magenta px-2 py-1 uppercase">{product.badge}</span>
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-display text-2xl text-white uppercase">{product.name}</h3>
                <p className="font-sans text-sm text-gray-400 mb-4">{product.description}</p>
                <div className="flex justify-between items-center mb-4 mt-auto">
                  <span className="font-display text-3xl text-electric-magenta">R$ {product.price}</span>
                  {product.oldPrice && (
                    <span className="font-sans text-sm font-bold text-gray-400 line-through">R$ {product.oldPrice}</span>
                  )}
                </div>
                <Link to="/carrinho" className="text-center block w-full bg-electric-magenta text-white py-3 font-display text-2xl uppercase tracking-widest hover:brightness-110 transition-all shadow-neon-magenta">COMPRAR AGORA</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
