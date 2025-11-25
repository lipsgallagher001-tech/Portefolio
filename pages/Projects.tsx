import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">
            Mes <span className="text-accent">Projets</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Une archive complète de mes travaux en branding, direction artistique et design d'interface. Chaque projet est une réponse unique à une problématique complexe.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;