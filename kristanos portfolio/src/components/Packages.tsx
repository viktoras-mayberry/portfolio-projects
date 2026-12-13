import { Check, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '@/lib/hooks';

const packages = [
  {
    name: 'Single Video',
    price: '₦25,000',
    period: '',
    bestFor: 'For brands that need one strong video asset.',
    includes: [
      'One video up to 30 seconds',
      'Concept development',
      'Script/storyboard',
      'AI video production',
      'Professional editing',
      'Sound design & music',
      'Graphics',
      '9:16 vertical format',
      '2 revisions',
    ],
    cta: 'Start a Project',
    featured: false,
  },
  {
    name: 'Monthly Starter',
    price: '₦80,000',
    period: '/ month',
    subLabel: '4 videos per month',
    bestFor: 'For brands beginning a consistent short-form content schedule.',
    includes: [
      '4 videos per month',
      'Concept development',
      'AI video production',
      'Professional editing',
      'Sound design & music',
      'Graphics',
      '9:16 format',
      '2 revisions per video',
    ],
    cta: 'Choose Starter',
    featured: false,
  },
  {
    name: 'Monthly Growth',
    price: '₦140,000',
    period: '/ month',
    subLabel: '8 videos per month',
    badge: 'BEST FOR CONSISTENT CONTENT',
    bestFor: 'For brands that need more frequent creative output.',
    includes: [
      '8 videos per month',
      'Concept development',
      'AI video production',
      'Professional editing',
      'Sound design & music',
      'Graphics',
      '9:16 format',
      '2 revisions per video',
    ],
    cta: 'Choose Growth',
    featured: true,
  },
];

const flexibleOptions = [
  { duration: '10–30 sec', price: '₦25,000' },
  { duration: '30–45 sec', price: '₦35,000' },
  { duration: '45–90 sec', price: '₦50,000' },
];

const addOns = [
  { name: 'Ad Copy', price: '+₦10,000' },
  { name: 'Additional Format', price: '+₦5,000' },
  { name: 'Rush 48h', price: '+₦10,000' },
  { name: 'Extra Revision', price: '+₦5,000' },
];

export default function Packages() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="packages" className="relative py-20 lg:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="mb-12 lg:mb-16 max-w-3xl">
          <p className="text-sm font-mono text-ink-400 mb-4">CONTENT PACKAGES</p>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-ink-900 leading-tight">
            Flexible creative production for brands that need a single standout video or
            a consistent stream of advertising content.
          </h2>
        </div>

        {/* Package cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl border p-7 flex flex-col transition-all duration-200 ${
                pkg.featured
                  ? 'bg-ink-900 border-ink-900 text-white'
                  : 'bg-white border-ink-200 hover:border-ink-400'
              }`}
            >
              {pkg.badge && (
                <span className="inline-block text-xs font-mono text-ink-300 bg-white/10 rounded-full px-3 py-1 mb-5">
                  {pkg.badge}
                </span>
              )}

              <h3 className={`font-display font-bold text-xl mb-2 ${pkg.featured ? 'text-white' : 'text-ink-900'}`}>
                {pkg.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-1">
                <span className={`font-display font-extrabold text-3xl ${pkg.featured ? 'text-white' : 'text-ink-900'}`}>
                  {pkg.price}
                </span>
                {pkg.period && (
                  <span className="text-sm text-ink-400">
                    {pkg.period}
                  </span>
                )}
              </div>
              {pkg.subLabel && (
                <p className={`text-sm mb-4 ${pkg.featured ? 'text-ink-400' : 'text-ink-500'}`}>
                  {pkg.subLabel}
                </p>
              )}

              <p className={`text-sm leading-relaxed mb-6 ${pkg.featured ? 'text-ink-300' : 'text-ink-500'}`}>
                {pkg.bestFor}
              </p>

              <div className={`border-t pt-5 mb-6 ${pkg.featured ? 'border-white/10' : 'border-ink-100'}`}>
                <p className="text-xs font-mono uppercase mb-3 text-ink-400">
                  Includes
                </p>
                <ul className="space-y-2.5">
                  {pkg.includes.map((item) => (
                    <li key={item} className={`flex items-start gap-2.5 text-sm ${pkg.featured ? 'text-ink-200' : 'text-ink-600'}`}>
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.featured ? 'text-ink-300' : 'text-ink-400'}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={scrollToContact}
                className={`mt-auto flex items-center justify-center gap-2 px-5 py-3 font-semibold text-sm rounded-lg transition-colors duration-200 ${
                  pkg.featured
                    ? 'bg-white text-ink-900 hover:bg-ink-100'
                    : 'bg-ink-900 text-white hover:bg-ink-800'
                }`}
              >
                {pkg.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Flexible video options */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <h3 className="font-display font-bold text-lg text-ink-900 mb-1">Flexible Video Options</h3>
            <p className="text-sm text-ink-400 mb-5">Need something different?</p>
            <div className="border border-ink-200 rounded-xl divide-y divide-ink-100">
              {flexibleOptions.map((opt) => (
                <div key={opt.duration} className="flex items-center justify-between px-5 py-4">
                  <span className="text-sm text-ink-700 font-medium">{opt.duration}</span>
                  <span className="text-sm text-ink-900 font-semibold font-mono">{opt.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-ink-900 mb-1">Add-Ons</h3>
            {/* Spacer matching the subtitle on the left, so both tables line up side by side. */}
            <div className="hidden md:block h-5 mb-5" aria-hidden="true" />
            <div className="border border-ink-200 rounded-xl divide-y divide-ink-100">
              {addOns.map((addon) => (
                <div key={addon.name} className="flex items-center justify-between px-5 py-4">
                  <span className="text-sm text-ink-700 font-medium">{addon.name}</span>
                  <span className="text-sm text-ink-900 font-semibold font-mono">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Pricing note */}
        <p className="text-sm text-ink-400 text-center mt-12 max-w-2xl mx-auto leading-relaxed">
          Final scope, turnaround and pricing are confirmed together before any work
          begins — no surprises. Every package includes the deliverables listed; nothing
          is charged that has not been agreed first.
        </p>
      </div>
    </section>
  );
}
