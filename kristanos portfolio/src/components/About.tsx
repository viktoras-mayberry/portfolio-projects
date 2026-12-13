import { useScrollReveal } from '@/lib/hooks';

export default function About() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative py-20 lg:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: text */}
          <div className="lg:col-span-7">
            <p className="text-sm font-mono text-ink-400 mb-4">ABOUT</p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-ink-900 leading-tight mb-8">
              The creative mind behind Kristan Studios
            </h2>

            <p className="text-lg md:text-xl text-ink-700 font-medium leading-relaxed mb-6">
              I turn ideas into videos people want to watch.
            </p>

            <p className="text-ink-500 leading-relaxed mb-8 text-base">
              Kristan Studios is an AI-powered creative production studio focused on advertising
              and visual storytelling. I combine creative direction, AI-generated visuals and
              professional editing to help brands turn products, services and ideas into
              compelling content.
            </p>

            <div className="border-l-2 border-ink-300 pl-6 py-2">
              <p className="font-display font-bold text-xl md:text-2xl text-ink-900 leading-snug">
                AI creates the possibilities.
                <br />
                Creative direction makes them matter.
              </p>
            </div>
          </div>

          {/* Right: portrait — replace public/kristan-portrait.jpg to update it */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-2xl bg-ink-100 border border-ink-200 overflow-hidden">
              <img
                src="/kristan-portrait.jpg"
                alt="Portrait of the creator behind Kristan Studios"
                width={1024}
                height={1024}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
