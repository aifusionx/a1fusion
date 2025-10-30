import { TestimonialsSection as TestimonialsWithMarquee } from '../ui/testimonials-with-marquee';

const testimonials = [
  {
    author: {
      name: "Sarah Johnson",
      handle: "CEO, TechStart",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "AI Fusion transformed our online presence. Their free mockup service helped us visualize the end result before committing."
  },
  {
    author: {
      name: "Michael Chen",
      handle: "Founder, InnovateCo",
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face"
    },
    text: "The team's expertise in AI-powered development helped us create a website that truly stands out. Highly recommended!"
  },
  {
    author: {
      name: "Emily Davis",
      handle: "Marketing Director, GrowthLabs",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    text: "Working with AI Fusion was a game-changer. They delivered beyond our expectations and within our timeline."
  },
  {
    author: {
      name: "David Park",
      handle: "CTO, InnovateTech",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The speed and quality of delivery exceeded our expectations. The AI-powered features are incredibly intuitive and powerful."
  },
  {
    author: {
      name: "Rachel Martinez",
      handle: "Product Manager, DesignHub",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Outstanding service and communication throughout. The final product perfectly captures our brand vision."
  }
];

export default function TestimonialsSection() {
  return (
    <TestimonialsWithMarquee
      id="testimonials"
      title="Client Testimonials"
      description="Don't just take our word for it - hear from businesses we've helped transform"
      testimonials={testimonials}
      className="bg-gray-50 dark:bg-gray-950"
    />
  );
}
