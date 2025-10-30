import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import ThemeLogo from './ThemeLogo';

export default function Footer() {
  const links = {
    company: [
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    services: [
      { label: 'Free Mockups', href: '#services' },
      { label: 'MVP Development', href: '#services' },
    ],
    resources: [
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  };

  const scrollToSection = (href: string) => {
    const sectionId = href.substring(1);
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const targetPosition = element.offsetTop - navbarHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-100 dark:bg-gray-950 border-t border-gray-300 dark:border-gray-800 py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <button onClick={() => scrollToSection('#hero')} className="mb-6 inline-block transition-transform duration-300 hover:scale-105">
              <ThemeLogo className="h-[100px] w-auto" />
            </button>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Transform your digital presence with rapid web development. Get instant mockups and 
              exceptional websites tailored to your industry.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-black dark:text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-black dark:text-white">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-black dark:text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-black dark:text-white">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6">Company</h3>
            <ul className="space-y-4">
              {links.company.map((link) => (
                <li key={link.href}>
                  <button onClick={() => scrollToSection(link.href)} className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-left">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              {links.services.map((link) => (
                <li key={link.href}>
                  <button onClick={() => scrollToSection(link.href)} className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-left">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6">Contact</h3>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li>
                <a href="mailto:aifusionx@gmail.com" className="hover:text-black dark:hover:text-white transition-colors">
                  aifusionx@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}