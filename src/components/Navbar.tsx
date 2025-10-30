import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeLogo from './ThemeLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const links = [
    { href: '#hero', label: 'Home' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const sectionId = href.substring(1);
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const targetPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <div className="flex items-center gap-4 max-w-7xl w-full">
        <button
          onClick={() => scrollToSection('#hero')}
          className="flex items-center"
        >
          <ThemeLogo className="h-48 w-auto transition-transform duration-300 hover:scale-105" />
        </button>

        <div className="glass-pill flex-1">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="hidden md:flex items-center gap-1 mx-auto">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`relative text-xs px-4 py-2 rounded-full transition-all duration-300 ${
                  activeSection === link.href.substring(1)
                    ? 'text-black dark:text-white font-medium nav-item-active'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 font-normal'
                }`}
              >
                {link.label}
              </button>
            ))}
            </div>

            <button
              className="md:hidden text-black dark:text-white p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-all"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 ml-32">
          <div className="glass-pill-mobile">
            <div className="flex flex-col gap-1 p-3">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm text-left px-4 py-2.5 rounded-lg transition-all duration-300 ${
                    activeSection === link.href.substring(1)
                      ? 'text-black dark:text-white font-medium bg-black/10 dark:bg-white/10'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5 font-normal'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}