import React from 'react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative break-inside-avoid mb-8">
      <div className="relative overflow-hidden rounded-lg bg-surface">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
        />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <span className="text-accent text-xs font-sans font-bold uppercase tracking-wider mb-2 block">
              {project.category}
            </span>
            <div className="flex items-end justify-between">
              <h3 className="text-white font-display text-2xl font-bold">
                {project.title}
              </h3>
              <div className="bg-white text-black p-2 rounded-full">
                <ArrowUpRight size={20} />
              </div>
            </div>
            <p className="text-gray-300 font-sans text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;