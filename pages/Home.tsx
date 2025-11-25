import React from 'react';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  // Show only first 3 projects on home
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="animate-fade-in">
      <Hero />
      
      <section className="py-24 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">Sélection Récente</h2>
              <div className="h-1 w-16 bg-accent"></div>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-2 text-sm font-bold hover:text-accent transition-colors">
              VOIR TOUT <ArrowRight size={16} />
            </Link>
          </div>

          <div className="columns-1 md:columns-3 gap-8 space-y-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-bold border-b border-white/20 pb-1 hover:text-accent hover:border-accent transition-all">
              VOIR TOUS LES PROJETS <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;