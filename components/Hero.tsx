import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Abstract Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="font-sans font-medium text-accent tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in-up">
          Portfolio Créatif
        </h2>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-9xl tracking-tighter leading-none mb-8 mix-blend-difference text-white">
          VISUAL <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">EXPERIENCES</span>
        </h1>
        <p className="max-w-2xl mx-auto font-sans text-gray-400 text-lg md:text-xl leading-relaxed mb-12">
          Je conçois des identités numériques et des langages visuels pour les marques qui osent être différentes. 
          Minimalisme, typographie et innovation.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Link to="/projects" className="group relative px-8 py-4 bg-white text-black font-sans font-bold text-sm tracking-wide overflow-hidden rounded-full">
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">VOIR MES PROJETS</span>
            <div className="absolute inset-0 bg-accent transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
          </Link>
          <Link to="/contact" className="text-white font-sans text-sm font-medium hover:text-accent transition-colors flex items-center gap-2">
            Discuter d'un projet <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;