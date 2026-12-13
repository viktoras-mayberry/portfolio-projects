import { useScrollReveal } from '@/lib/hooks';

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understand the brand, product, audience, objective, and intended platform.',
  },
  {
    num: '02',
    title: 'Concept',
    desc: 'Develop the creative angle, hook, story, script, and visual direction.',
  },
  {
    num: '03',
    title: 'Create',
    desc: 'Produce the AI-generated visuals and assemble the video through professional editing, sound design, and finishing.',
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'Finalise the agreed deliverables and prepare them for the intended platform.',
  },
];

export default function Process() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="process" className="relative py-20 lg:py-28 bg-ink-50 border-y border-ink-100">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-12 lg:mb-16">
          <p className="text-sm font-mono text-ink-400 mb-4">PROCESS</p>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-ink-900 leading-tight">
            From idea to final cut.
          </h2>
        </div>

        {/* Timeline */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink-200 border border-ink-200 rounded-xl overflow-hidden">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-ink-50 p-7 lg:p-8 group hover:bg-white transition-colors duration-200"
            >
              <span className="font-mono text-sm text-ink-400 mb-4 block">{step.num}</span>
              <h3 className="font-display font-bold text-xl text-ink-900 mb-3 uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
