import React from 'react';
import { SERVICES } from '../constants';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-fade-in min-h-screen bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <span className="text-accent text-sm font-bold tracking-widest uppercase">Expertise</span>
          <h1 className="font-display text-5xl md:text-7xl font-bold mt-4 mb-6">Services & Tarifs</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Je collabore avec des clients ambitieux pour créer des produits numériques durables et impactants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="flex flex-col p-8 border border-white/10 rounded-3xl bg-surface hover:border-accent/50 transition-colors duration-300 group">
              <h3 className="font-display text-3xl font-bold mb-6 group-hover:text-accent transition-colors">{service.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed flex-grow">
                {service.description}
              </p>
              
              <ul className="space-y-3 mb-8 text-sm text-gray-300">
                <li className="flex items-center gap-3">
                  <span className="p-1 rounded-full bg-white/10 text-accent"><Check size={12} /></span>
                  Analyse Stratégique
                </li>
                <li className="flex items-center gap-3">
                  <span className="p-1 rounded-full bg-white/10 text-accent"><Check size={12} /></span>
                  Design & Itérations
                </li>
                <li className="flex items-center gap-3">
                  <span className="p-1 rounded-full bg-white/10 text-accent"><Check size={12} /></span>
                  Livraison Assets HD
                </li>
              </ul>

              <div className="pt-6 border-t border-white/5 mt-auto">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase text-gray-500 font-bold tracking-wider">Investissement</span>
                    <span className="text-lg font-display font-bold text-white">{service.priceStart}</span>
                </div>
                <Link to="/contact" className="block w-full py-3 text-center rounded-full bg-white text-black font-bold text-sm hover:bg-accent transition-colors">
                    Demander un Devis
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;