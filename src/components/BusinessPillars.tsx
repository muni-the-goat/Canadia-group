import { motion } from 'motion/react';
import { Building2, DollarSign, Plane, GraduationCap, Hotel, TrendingUp } from 'lucide-react';
import { useInView } from './useInView';

const pillars = [
  {
    icon: DollarSign,
    title: 'Banking & Finance',
    description: 'Comprehensive financial services including commercial banking, microfinance, and investment solutions.',
  },
  {
    icon: Building2,
    title: 'Real Estate & Infrastructure',
    description: 'Large-scale urban development, commercial properties, and critical infrastructure projects.',
  },
  {
    icon: Plane,
    title: 'Airports & Transportation',
    description: 'Aviation infrastructure management and integrated transportation solutions.',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'International standard educational institutions fostering Cambodia\'s future leaders.',
  },
  {
    icon: Hotel,
    title: 'Hospitality',
    description: 'Premium hotels and resorts that position Cambodia as a world-class destination.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Holdings',
    description: 'Strategic equity investments across high-growth sectors and emerging industries.',
  },
];

export function BusinessPillars() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section id="businesses" className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-[#DAB428] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl text-[#A42A28] mb-4">
            Our Business Pillars
          </h2>
          <p className="text-lg text-[#555556] max-w-2xl mx-auto">
            Diversified operations across key sectors driving Cambodia's economic development
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-[#DAB428] group-hover:h-full transition-all duration-300" />
                <div className="mb-6">
                  <Icon className="w-12 h-12 text-[#A42A28] group-hover:text-[#DAB428] transition-colors duration-300" />
                </div>
                <h3 className="text-2xl text-[#A42A28] mb-4">
                  {pillar.title}
                </h3>
                <p className="text-[#555556] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}