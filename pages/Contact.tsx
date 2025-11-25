import React from 'react';
import { Mail, Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-fade-in min-h-screen flex flex-col justify-center">
       <div className="max-w-4xl mx-auto px-4 text-center">
            <span className="inline-block py-1 px-3 border border-accent rounded-full text-accent text-xs font-bold uppercase tracking-widest mb-6">
                Disponible pour freelance
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-bold mb-8 leading-none text-white">
                Let's work <br/>
                <span className="text-gray-700 hover:text-white transition-colors duration-500">together.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-16 max-w-2xl mx-auto">
              Vous avez un projet ambitieux ? Une idée folle ? Ou simplement envie de dire bonjour ? Mon inbox est ouverte.
            </p>
            
            <a href="mailto:hello@alexdesign.com" className="group relative inline-flex items-center gap-4 text-accent text-3xl md:text-5xl font-display font-bold transition-colors pb-2">
              <span>hello@alexdesign.com</span>
              <ArrowUpRight className="transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" size={48} />
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent/30 group-hover:bg-accent transition-colors"></div>
            </a>
            
            <div className="flex justify-center gap-6 mt-20">
              <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all group">
                <Instagram size={20} /> <span className="text-sm font-bold">Instagram</span>
              </a>
              <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all group">
                <Linkedin size={20} /> <span className="text-sm font-bold">LinkedIn</span>
              </a>
              <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all group">
                <Twitter size={20} /> <span className="text-sm font-bold">Twitter</span>
              </a>
            </div>

             <div className="mt-24 pt-8 border-t border-white/5 text-gray-600 text-sm font-mono">
              <p>Paris, France (GMT+1)</p>
              <p className="mt-2">© {new Date().getFullYear()} Alex Design. All rights reserved.</p>
            </div>
      </div>
    </div>
  );
};

export default Contact;