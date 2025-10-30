import { motion } from 'framer-motion';
import { Bot, Code, Globe, Users } from 'lucide-react';
import ValuesMarquee from '../components/ValuesMarquee';

const stats = [
  { label: 'Projects Completed', value: '500+' },
  { label: 'Happy Clients', value: '200+' },
  { label: 'Team Members', value: '50+' },
  { label: 'Countries Served', value: '20+' },
];

const values = [
  {
    icon: Bot,
    title: 'AI Innovation',
    description: 'We leverage cutting-edge AI technology to create smarter, more efficient web solutions.',
  },
  {
    icon: Code,
    title: 'Quality Code',
    description: 'Our development practices ensure clean, maintainable, and scalable code.',
  },
  {
    icon: Users,
    title: 'Client Focus',
    description: "We prioritize understanding and meeting our clients' unique needs and goals.",
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'We serve clients worldwide, bringing diverse perspectives to every project.',
  },
];

export default function About() {
  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="heading-lg mb-6">
              <span className="text-gradient">About AI Fusion</span>
            </h1>
            <p className="text-gray-400 text-lg mb-12">
              We're a team of developers, designers, and AI specialists dedicated to creating
              exceptional web experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-white">Our Values</h2>
            <p className="text-gray-600 dark:text-gray-400">The principles that guide our work</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ValuesMarquee values={values} reverse />
          </motion.div>
        </div>
      </section>
    </div>
  );
}