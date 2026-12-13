import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, X, Info } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import { useScrollReveal } from '@/lib/hooks';
import { orderedProjects, cloudinaryPosterUrl, type PortfolioProject } from '@/data/portfolio';

function ProjectModal({
  project,
  onClose,
}: {
  project: PortfolioProject;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Return focus to the card that opened the modal when it closes.
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-ink-950/85 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-ink-900 rounded-t-2xl overflow-hidden">
          <VideoPlayer
            publicId={project.publicId}
            title={project.title}
            poster={project.poster}
            autoPlay
          />
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close video"
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-ink-900 hover:bg-ink-100 transition-colors shadow-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-ink-100 rounded-full text-xs font-medium text-ink-600">
              {project.category}
            </span>
            {project.disclosure && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-ink-50 border border-ink-200 rounded-full text-xs text-ink-500">
                <Info className="w-3 h-3" />
                {project.disclosure}
              </span>
            )}
          </div>
          <h3 className="font-display font-extrabold text-2xl md:text-3xl text-ink-900 mb-4">
            {project.title}
          </h3>
          <p className="text-ink-500 leading-relaxed max-w-2xl">{project.description}</p>
          {project.details && (
            <p className="text-ink-500 leading-relaxed max-w-2xl mt-4">{project.details}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="work" className="relative py-20 lg:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <p className="text-sm font-mono text-ink-400 mb-4">SELECTED WORK</p>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-ink-900 leading-tight max-w-3xl">
            Advertising concepts built to make brands impossible to ignore.
          </h2>
        </div>

        {/* Editorial grid — driven entirely by src/data/portfolio.ts */}
        <div className="grid md:grid-cols-2 gap-5">
          {orderedProjects.map((project) => {
            const poster = project.poster ?? cloudinaryPosterUrl(project.publicId);
            return (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                aria-label={`Watch project: ${project.title}`}
                className="group relative aspect-video rounded-xl overflow-hidden bg-ink-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2"
              >
                <img
                  src={poster}
                  alt={`Preview frame for ${project.title}`}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />

                {/* Play indicator */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Play className="w-4 h-4 text-ink-900 fill-ink-900 ml-0.5" />
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <p className="text-xs text-ink-300 font-mono">{project.category}</p>
                    {project.disclosure && (
                      <span className="px-2 py-0.5 bg-white/15 rounded-full text-[11px] text-ink-200">
                        {project.disclosure}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-white text-xl">{project.title}</h3>
                  <p className="text-sm text-ink-300 line-clamp-2 mt-1">
                    {project.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}
    </section>
  );
}
