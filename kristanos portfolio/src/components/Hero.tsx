import { ArrowRight } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import { showreel } from '@/data/portfolio';

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center bg-white pt-32 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        {/* Headline */}
        <div className="max-w-5xl">
          <p className="text-sm font-mono text-ink-400 mb-4 tracking-widest uppercase animate-fade-in">
            Kristan Studios
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ink-900 leading-[1.08] tracking-tight animate-fade-in">
            AI Video Creator
            <br />
            for brands that want
            <br />
            <span className="text-ink-400">to be remembered.</span>
          </h1>

          <p
            className="mt-8 max-w-2xl text-lg md:text-xl text-ink-500 leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.15s' }}
          >
            I create AI-powered commercials, UGC ads and visual content that help brands
            capture attention, communicate clearly and sell.
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-col sm:flex-row items-start gap-4 animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            <button
              onClick={() => scrollTo('work')}
              className="group flex items-center gap-2 px-7 py-3.5 bg-ink-900 text-white font-semibold rounded-lg hover:bg-ink-800 transition-colors duration-200"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="flex items-center gap-2 px-7 py-3.5 bg-white text-ink-900 font-semibold rounded-lg border border-ink-300 hover:border-ink-900 transition-colors duration-200"
            >
              Start a Project
            </button>
          </div>
        </div>

        {/* Showreel — the first and primary video on the site */}
        <div className="mt-16 lg:mt-20 animate-fade-up" style={{ animationDelay: '0.45s' }}>
          <div
            className="relative w-full rounded-2xl overflow-hidden bg-ink-900"
            style={{ aspectRatio: '16 / 9' }}
          >
            <VideoPlayer
              publicId={showreel.publicId}
              title={showreel.title}
            />
            <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
          </div>
          <p className="mt-4 text-sm text-ink-400 text-center">
            {showreel.description}
          </p>
        </div>
      </div>
    </section>
  );
}
