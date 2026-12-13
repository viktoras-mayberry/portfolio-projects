import { Video, Film, Smartphone, Lightbulb, Image } from 'lucide-react';
import { useScrollReveal } from '@/lib/hooks';

const services = [
  {
    num: '01',
    icon: Video,
    title: 'AI Video Advertising',
    desc: 'Social-first video ads built around strong hooks, product benefits, storytelling, and clear calls to action.',
  },
  {
    num: '02',
    icon: Film,
    title: 'AI Product Commercials',
    desc: 'Cinematic product-focused videos featuring considered composition, lighting, movement, and premium visual presentation.',
  },
  {
    num: '03',
    icon: Smartphone,
    title: 'AI UGC Ads',
    desc: 'Relatable, creator-style advertising concepts designed to communicate product value naturally and connect with social audiences.',
  },
  {
    num: '04',
    icon: Lightbulb,
    title: 'AI Explainer Videos',
    desc: 'Visual storytelling that helps businesses communicate their services, processes, and ideas more clearly.',
  },
  {
    num: '05',
    icon: Image,
    title: 'AI Visual Content',
    desc: "AI-generated visual assets and campaign imagery that support a brand's advertising and creative direction.",
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="services" className="relative py-20 lg:py-28 bg-ink-50 border-y border-ink-100">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="mb-12 lg:mb-16 max-w-3xl">
          <p className="text-sm font-mono text-ink-400 mb-4">WHAT I CREATE</p>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-ink-900 leading-tight">
            From short-form ads to cinematic product films, I combine creative direction,
            AI-generated visuals and professional editing to produce content designed
            around your brand and audience.
          </h2>
        </div>

        {/* Services list */}
        <div className="divide-y divide-ink-200 border-y border-ink-200">
          {services.map((service) => (
            <div
              key={service.num}
              className="group grid md:grid-cols-12 gap-4 md:gap-8 py-8 hover:bg-white transition-colors duration-200 -mx-6 px-6 md:mx-0 md:px-0 md:hover:bg-transparent md:hover:px-0"
            >
              {/* Number */}
              <div className="md:col-span-1">
                <span className="font-mono text-sm text-ink-400">{service.num}</span>
              </div>

              {/* Title */}
              <div className="md:col-span-4">
                <div className="flex items-center gap-3">
                  <service.icon className="w-5 h-5 text-ink-400 flex-shrink-0" />
                  <h3 className="font-display font-bold text-xl text-ink-900">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <div className="md:col-span-6">
                <p className="text-ink-500 leading-relaxed text-base">
                  {service.desc}
                </p>
              </div>

              {/* Arrow */}
              <div className="md:col-span-1 hidden md:flex items-start justify-end">
                <span className="text-ink-300 group-hover:text-ink-900 transition-colors text-2xl">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
