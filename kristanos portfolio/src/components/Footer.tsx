import { ArrowUp } from 'lucide-react';
import { contactLinks } from '@/data/contact';

const footerLinks = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink-950 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl mb-3">
              Kristan Studios
            </h3>
            <p className="text-ink-400 text-sm mb-2">
              AI Video Creator & Advertising Creative
            </p>
            <p className="text-ink-500 text-sm leading-relaxed max-w-md mb-6">
              AI-powered creative production for brands that want to turn products into
              stories people remember.
            </p>
            <ul className="flex items-center gap-3">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={`${link.label}: ${link.value}`}
                    title={`${link.label}: ${link.value}`}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink-400 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <link.icon className="w-4 h-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:text-right">
            <div className="flex flex-col lg:items-end gap-3 mb-6">
              <button
                onClick={() => handleNavClick('contact')}
                className="flex items-center gap-3 text-ink-300 hover:text-white transition-colors"
              >
                Start a Project
                <ArrowUp className="w-4 h-4 text-ink-500 rotate-45" />
              </button>
            </div>

            <nav className="flex flex-wrap gap-x-6 gap-y-2 lg:justify-end">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="text-sm text-ink-400 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-ink-500">
            © {new Date().getFullYear()} Kristan Studios. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm text-ink-400 hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
