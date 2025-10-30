import { motion } from 'framer-motion';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PricingSection } from '@/components/ui/pricing';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    info: 'Perfect for small businesses getting started',
    price: {
      monthly: 997,
      yearly: Math.round(997 * 12 * (1 - 0.15)),
    },
    features: [
      { text: 'Up to 5 pages' },
      { text: 'Basic SEO setup', tooltip: 'Standard meta tags and basic optimization' },
      { text: 'Mobile responsive design' },
      { text: 'Contact form' },
      { text: 'Google Analytics integration' },
      { text: 'Basic meta tags' },
      { text: '1 revision round' },
      { text: 'SSL certificate' },
      { text: 'Basic keyword research' },
      { text: 'Standard meta descriptions' },
      { text: 'Simple sitemap' },
      { text: 'Basic image optimization' },
    ],
    btn: {
      text: 'Get Started',
      href: 'https://buy.stripe.com/4gw8Ar2dP7Mt7EAcMN',
    },
  },
  {
    highlighted: true,
    id: 'professional',
    name: 'Professional',
    info: 'Ideal for growing businesses',
    price: {
      monthly: 2497,
      yearly: Math.round(2497 * 12 * (1 - 0.15)),
    },
    features: [
      { text: 'Up to 10 pages' },
      { text: 'Advanced SEO optimization', tooltip: 'Comprehensive on-page and technical SEO' },
      { text: 'Custom animations' },
      { text: 'Blog integration' },
      { text: 'Social media integration' },
      { text: 'Priority support', tooltip: 'Get 24/7 priority email support' },
      { text: '3 revision rounds' },
      { text: 'Performance optimization' },
      { text: 'Custom 404 page' },
      { text: 'Comprehensive keyword research' },
      { text: 'Advanced meta optimization' },
      { text: 'XML sitemap' },
      { text: 'Schema markup' },
      { text: 'Local SEO setup' },
      { text: 'Monthly SEO report' },
    ],
    btn: {
      text: 'Get Started',
      href: 'https://buy.stripe.com/6oEg2T05H9UB8IE3ce',
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    info: 'Complete solution for large organizations',
    price: {
      monthly: 4997,
      yearly: Math.round(4997 * 12 * (1 - 0.15)),
    },
    features: [
      { text: 'Unlimited pages' },
      { text: 'Premium SEO suite', tooltip: 'Full suite of advanced SEO tools and strategies' },
      { text: 'Custom functionality' },
      { text: 'E-commerce integration' },
      { text: 'Multi-language support' },
      { text: 'Advanced analytics' },
      { text: 'Unlimited revisions' },
      { text: '24/7 priority support', tooltip: 'Dedicated support team available around the clock' },
      { text: 'Custom admin dashboard' },
      { text: 'AI-powered SEO optimization' },
      { text: 'Competitor analysis' },
      { text: 'Content strategy' },
      { text: 'Advanced schema markup' },
      { text: 'International SEO' },
      { text: 'Weekly SEO reports' },
      { text: 'Technical SEO audit' },
      { text: 'Conversion optimization' },
    ],
    btn: {
      text: 'Contact Sales',
      href: 'https://buy.stripe.com/28o7wn7y9feV7EA6or',
    },
  },
];

export default function Pricing() {
  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-8"
          >
            <h1 className="heading-lg mb-6">
              <span className="text-gradient">Simple, Transparent Pricing</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Choose the perfect plan for your business needs
            </p>
          </motion.div>

          <PricingSection
            plans={PLANS}
            heading=""
            className="py-0"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 max-w-3xl mx-auto bg-white dark:bg-black/50 border border-gray-200 dark:border-primary/20 rounded-xl p-6 backdrop-blur-sm"
          >
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Custom Requirements?</h3>
                <p className="text-gray-400">
                  Need a custom solution? Contact us for a tailored package that meets your specific needs.
                  We offer flexible options for enterprises and special projects.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-primary hover:text-white hover:bg-primary px-4 py-2 rounded-lg mt-4 transition-colors"
                >
                  Contact Sales <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}