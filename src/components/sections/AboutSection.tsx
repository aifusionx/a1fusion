import { motion } from 'framer-motion';
import { Bot, Code, Users, Globe } from 'lucide-react';
import { ValuesSection } from '../ui/values-with-marquee';
import { AnimatedCounter } from '../AnimatedCounter';

const stats = [
  { label: 'Projects Completed', value: 500, suffix: '+' },
  { label: 'Happy Clients', value: 200, suffix: '+' },
  { label: 'Team Members', value: 50, suffix: '+' }
];

const values = [
  { icon: Bot, title: 'AI Innovation', description: 'We leverage cutting-edge AI technology to create smarter, more efficient web solutions.' },
  { icon: Code, title: 'Quality Code', description: 'Our development practices ensure clean, maintainable, and scalable code.' },
  { icon: Users, title: 'Client Focus', description: "We prioritize understanding and meeting our clients' unique needs and goals." },
  { icon: Globe, title: 'Global Reach', description: 'We serve clients worldwide, bringing diverse perspectives to every project.' }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="heading-lg mb-6">
            <span className="text-gradient">About AI Fusion</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-10">
            We're a team of developers, designers, and AI specialists dedicated to creating exceptional web experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }} 
              className="text-center"
            >
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                duration={5000}
                className="text-4xl md:text-5xl font-bold text-gradient mb-2"
              />
              <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <ValuesSection
            title="Our Values"
            description="The principles that guide our work"
            values={values}
            className="py-0 bg-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
