import React from 'react';
import { Link } from 'react-router-dom';
import { navigationLinks } from '../../data/mockData';
import { User, ShoppingCart } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-black/80 backdrop-blur-md text-electric-magenta w-full top-0 sticky z-50 border-b border-gray-800">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="font-display text-3xl tracking-tighter uppercase text-electric-magenta hover:text-circuit-green transition-colors">
          GORO DA MANSÃO
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navigationLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className="font-sans text-xs font-bold text-gray-400 hover:text-electric-magenta transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/login" className="hover:bg-gray-800 transition-all duration-300 p-2 rounded text-gray-400 hover:text-electric-magenta">
            <User size={24} />
          </Link>
          <Link to="/carrinho" className="hover:bg-gray-800 transition-all duration-300 p-2 rounded text-gray-400 hover:text-electric-magenta">
            <ShoppingCart size={24} />
          </Link>
        </div>
      </div>
    </header>
  );
};
