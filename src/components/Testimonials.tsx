import TestimonialsMarquee from './TestimonialsMarquee';

const testimonials = [
  {
    content: "AI Fusion transformed our online presence. Their free mockup service helped us visualize the end result before committing.",
    author: "Sarah Johnson",
    role: "CEO, TechStart",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    content: "The team's expertise in AI-powered development helped us create a website that truly stands out. Highly recommended!",
    author: "Michael Chen",
    role: "Founder, InnovateCo",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    content: "Working with AI Fusion was a game-changer. They delivered beyond our expectations and within our timeline.",
    author: "Emily Davis",
    role: "Marketing Director, GrowthLabs",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">
            Client Testimonials
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Don't just take our word for it
          </p>
        </div>

        <TestimonialsMarquee testimonials={testimonials} reverse />
      </div>
    </section>
  );
}