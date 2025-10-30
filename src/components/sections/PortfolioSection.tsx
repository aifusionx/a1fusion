import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useState } from 'react';
import PortfolioMarquee from '../PortfolioMarquee';
import { ShimmerButton } from '../ui/shimmer-button';

export default function PortfolioSection() {
  const { projects, loading } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
  };

  const categories = Array.from(new Set(projects.map(p => p.category)));
  const filteredProjects = selectedCategory
    ? projects.filter(p => p.category === selectedCategory)
    : projects;

  return (
    <section id="portfolio" className="py-16 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern text-white opacity-5" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <div className="flex items-center gap-2 text-sm text-white/60 mb-6 justify-center">
            <span>02</span><span>/</span><span>Our Portfolio</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Our Portfolio
          </h2>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Discover how we've helped businesses transform their digital presence with innovative,
            tailored solutions that drive real results and exceed expectations.
          </p>
        </motion.div>

        {loading ? (
          <div className="py-8">
            <div className="flex gap-8 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex-shrink-0 w-[320px] h-[420px] bg-white/10 rounded-3xl" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-2 rounded-full transition-all ${
                  selectedCategory === null
                    ? 'bg-white text-black'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                All Projects
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full transition-all ${
                    selectedCategory === category
                      ? 'bg-white text-black'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <PortfolioMarquee projects={filteredProjects} />
          </>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 flex justify-center items-center"
        >
          <ShimmerButton
            onClick={scrollToContact}
            className="shadow-2xl px-8 py-4"
            background="rgba(255, 255, 255, 1)"
            shimmerColor="#000000"
          >
            <span className="flex items-center gap-2 text-base font-medium text-black">
              Get Free Mockup <ArrowRight className="w-5 h-5" />
            </span>
          </ShimmerButton>
        </motion.div>
      </div>
    </section>
  );
}
