import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Smartphone } from 'lucide-react';
import { ShimmerButton } from '../ui/shimmer-button';

const services = [
  {
    title: 'Free Mockup Websites',
    description: 'Get a professional, custom-designed website mockup completely free. See your vision come to life before making any commitment.',
    price: 'Free',
    features: ['Custom homepage design', 'Industry-specific layout', 'Brand color integration', 'Responsive mockup preview'],
    icon: Globe,
    available: true
  },
  {
    title: 'Design MVP for Apps',
    description: 'Transform your app idea into a fully-designed MVP. From concept to interactive prototype, we bring your mobile vision to reality.',
    price: 'Coming Soon',
    features: ['Interactive prototype', 'User flow design', 'UI/UX best practices', 'App store ready assets'],
    icon: Smartphone,
    available: false
  }
];

export default function ServicesSection() {
  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-16 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center gap-2 text-sm text-black dark:text-white mb-4 justify-center">
            <span>03</span><span>/</span><span>Our Services</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">What We Offer</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Professional design solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white dark:bg-black border border-gray-300 dark:border-gray-800 rounded-2xl p-8 hover:border-gray-400 dark:hover:border-gray-700 transition-all duration-300 overflow-hidden"
            >
              {!service.available && (
                <div className="absolute top-6 right-6 bg-gradient text-white dark:text-black px-4 py-1.5 rounded-full text-sm font-medium">
                  Coming Soon
                </div>
              )}

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-black dark:text-white" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-3">{service.title}</h3>

                <div className="inline-block mb-4">
                  <span className="text-3xl font-bold text-gradient">{service.price}</span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {service.available ? (
                  <ShimmerButton
                    onClick={scrollToContact}
                    className="w-full shadow-lg"
                    background="rgba(0, 0, 0, 1)"
                  >
                    <span className="flex items-center gap-2 text-base font-medium text-white">
                      Get Started Free
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </ShimmerButton>
                ) : (
                  <button
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-800 text-gray-400 dark:text-gray-600 rounded-xl cursor-not-allowed font-medium"
                  >
                    Coming Soon
                  </button>
                )}
              </div>

              <div className="absolute inset-0 bg-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
