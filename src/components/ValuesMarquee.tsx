import { LucideIcon } from 'lucide-react';

interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface ValuesMarqueeProps {
  values: Value[];
  reverse?: boolean;
}

export default function ValuesMarquee({ values, reverse = false }: ValuesMarqueeProps) {
  const duplicatedValues = [...values, ...values];

  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 dark:from-gray-950 to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 dark:from-gray-950 to-transparent" />
      </div>

      <div className="flex">
        <div className={`flex gap-6 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
          {duplicatedValues.map((value, index) => (
            <div
              key={`${value.title}-${index}`}
              className="flex-shrink-0 w-72 p-6 rounded-xl bg-white dark:bg-black backdrop-blur-sm border border-gray-300 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-700 transition-all duration-300 hover:shadow-lg"
            >
              <value.icon className="w-12 h-12 text-black dark:text-white mb-4" />
              <h4 className="text-xl font-bold mb-2 text-black dark:text-white">{value.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
