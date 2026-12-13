import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress, useActiveSection } from '@/lib/hooks';

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

// Module-level so the observer in useActiveSection isn't rebuilt on every scroll.
const sectionIds = [...navItems.map((n) => n.id), 'home'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-px z-[60] bg-ink-100">
        <div
          className="h-full bg-ink-900 transition-all duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-ink-200 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button
            onClick={() => handleNavClick('home')}
            className="font-display font-extrabold text-base text-ink-900 tracking-tight uppercase"
          >
            Kristan Studios
          </button>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'text-ink-900'
                      : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2.5 bg-ink-900 text-white font-semibold text-sm rounded-lg hover:bg-ink-800 transition-colors duration-200"
            >
              Start a Project
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-ink-900 p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {isOpen && (
          <div className="lg:hidden bg-white mt-3 mx-4 rounded-xl p-6 border border-ink-200 shadow-lg animate-fade-in">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'text-ink-900 bg-ink-100'
                        : 'text-ink-500 hover:text-ink-900 hover:bg-ink-100'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full mt-2 px-4 py-3 bg-ink-900 text-white font-semibold text-sm rounded-lg"
                >
                  Start a Project
                </button>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
