import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TypewriterText from '../TypewriterText';
import WaveBackground from '../WaveBackground';
import { ShimmerButton } from '../ui/shimmer-button';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const titleVariants = {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 1.2,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.2
      }
    },
  };

  const titleTextVariants = {
    initial: { opacity: 0, y: 40 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    },
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const navbarHeight = 80;
      const targetPosition = contactSection.offsetTop - navbarHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-white dark:bg-black" />
        <WaveBackground />
        <motion.div
          className="absolute inset-0 bg-grid-pattern"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0">
          <div className="floating-shape shape-1" />
          <div className="floating-shape shape-2" />
          <div className="floating-shape shape-3" />
          <div className="floating-shape shape-4" />
        </div>
        <div className="absolute inset-0 bg-white/30 dark:bg-black/30 backdrop-blur-sm" />
      </div>

      <div className="container mx-auto px-4 pt-16 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={titleVariants}
            initial="initial"
            animate="animate"
            className="relative"
          >
            <motion.h1 className="heading-xl mb-4 relative z-10">
              <motion.span
                className="text-gradient inline-block"
                variants={titleTextVariants}
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.05, y: shouldReduceMotion ? 0 : -5 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                Premium Websites
              </motion.span>
              <br />
              <motion.span
                className="text-gradient inline-block"
                variants={titleTextVariants}
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.05, y: shouldReduceMotion ? 0 : -5 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                Without Premium Prices
              </motion.span>
            </motion.h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.6, duration: shouldReduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8"
          >
            <TypewriterText
              text="Get your website designed and delivered in less than 24 hrs"
              className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed block"
              delay={50}
              oneTime
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 1.2, duration: shouldReduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center items-center mt-6"
          >
            <ShimmerButton
              onClick={scrollToContact}
              className="shadow-2xl px-8 py-4"
              background="rgba(0, 0, 0, 1)"
            >
              <span className="flex items-center gap-2 text-base font-medium text-white dark:text-white">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </span>
            </ShimmerButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
