import { PortfolioProject } from '../lib/figma/types';
import { GlareCard } from './ui/glare-card';

interface PortfolioMarqueeProps {
  projects: PortfolioProject[];
}

export default function PortfolioMarquee({ projects }: PortfolioMarqueeProps) {
  const duplicatedProjects = [...projects, ...projects];

  const handleCardClick = (url: string | undefined) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent" />
      </div>

      <div className="flex">
        <div className="flex gap-8 animate-marquee hover:pause">
          {duplicatedProjects.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className="flex-shrink-0 w-[480px] box-border"
              onClick={() => handleCardClick(project.url)}
            >
              <GlareCard className="!p-0 !m-0 group cursor-pointer h-full bg-slate-900 overflow-hidden flex items-end justify-center">
                {project.image_url && (
                  <img
                    className="absolute inset-0 w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300 p-6"
                    src={project.image_url}
                    alt={project.title}
                  />
                )}
                <div className="relative z-10 w-full bg-gradient-to-t from-black/80 via-black/50 to-transparent py-6 px-4">
                  <h3 className="font-bold text-white text-2xl text-center m-0 leading-tight">{project.category}</h3>
                </div>
              </GlareCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
