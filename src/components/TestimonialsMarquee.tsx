interface Testimonial {
  content: string;
  author: string;
  role: string;
  image: string;
}

interface TestimonialsMarqueeProps {
  testimonials: Testimonial[];
  reverse?: boolean;
}

export default function TestimonialsMarquee({ testimonials, reverse = false }: TestimonialsMarqueeProps) {
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 dark:from-gray-950 to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 dark:from-gray-950 to-transparent" />
      </div>

      <div className="flex">
        <div className={`flex gap-6 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.author}-${index}`}
              className="flex-shrink-0 w-96 bg-white dark:bg-black rounded-xl border border-gray-300 dark:border-gray-800 p-8 hover:border-gray-400 dark:hover:border-gray-700 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative mb-6">
                <svg
                  className="absolute -top-4 -left-4 h-8 w-8 text-gray-300 dark:text-gray-700 transform -rotate-180"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
                <p className="relative text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  {testimonial.content}
                </p>
              </div>
              <div className="flex items-center">
                <img
                  className="h-12 w-12 rounded-full grayscale"
                  src={testimonial.image}
                  alt={testimonial.author}
                />
                <div className="ml-4">
                  <div className="text-base font-medium text-black dark:text-white">{testimonial.author}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
