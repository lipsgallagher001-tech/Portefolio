import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-fade-in bg-white text-black min-h-screen">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col lg:flex-row gap-16 items-start">
           
           <div className="lg:w-1/2 sticky top-32">
              <img 
                src="https://picsum.photos/seed/architect/800/1000" 
                alt="Portrait du designer" 
                className="w-full rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="mt-6 flex justify-between font-mono text-xs text-gray-500 uppercase tracking-widest">
                  <span>Basé à Paris</span>
                  <span>Expérience: 8 Ans</span>
                  <span>Dispo: Oui</span>
              </div>
           </div>

           <div className="lg:w-1/2">
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-12 leading-[0.9]">
                More than <br/> just pixels.
              </h1>
              
              <div className="space-y-8 text-lg md:text-xl text-gray-800 font-medium leading-relaxed">
                <p>
                  Je m'appelle Alex, je suis un designer multidisciplinaire obsédé par la clarté et l'impact.
                </p>
                <p className="text-gray-500">
                   Mon parcours a commencé dans les beaux-arts avant de plonger dans le monde numérique. Cette dualité façonne mon approche : je cherche toujours l'équilibre entre l'expression artistique pure et la fonctionnalité rigoureuse d'une interface utilisateur.
                </p>
                <p>
                  Je ne crois pas aux tendances éphémères. Je crois aux systèmes de design robustes, à la typographie qui a du caractère et aux mises en page qui racontent une histoire avant même qu'on ne lise le texte.
                </p>
              </div>

              <div className="mt-16 pt-16 border-t border-black/10">
                <h3 className="font-display text-2xl font-bold mb-6">Récompenses & Mentions</h3>
                <ul className="space-y-4 font-mono text-sm">
                    <li className="flex justify-between">
                        <span>Awwwards - Site of the Day</span>
                        <span className="text-gray-500">2023</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Behance - Featured Interaction</span>
                        <span className="text-gray-500">2022</span>
                    </li>
                     <li className="flex justify-between">
                        <span>CSS Design Awards - Innovation</span>
                        <span className="text-gray-500">2021</span>
                    </li>
                </ul>
              </div>
              
               <div className="mt-12">
                <img src="https://picsum.photos/seed/signature/200/80" alt="Signature" className="opacity-80" />
               </div>
           </div>
         </div>
       </div>
    </div>
  );
};

export default About;