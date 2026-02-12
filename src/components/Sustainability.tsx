import { motion } from 'motion/react';
import { Leaf, Users, Shield } from 'lucide-react';
import { useInView } from './useInView';

interface SustainabilityProps {
  sustainabilityImage: string;
}

export function Sustainability({ sustainabilityImage }: SustainabilityProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const pillars = [
    {
      icon: Leaf,
      title: 'Environmental Commitment',
      description: 'Implementing sustainable practices across all operations, from green building standards to renewable energy initiatives.',
    },
    {
      icon: Users,
      title: 'Community Development',
      description: 'Investing in education, healthcare, and local communities to create shared prosperity across Cambodia.',
    },
    {
      icon: Shield,
      title: 'Corporate Governance',
      description: 'Maintaining the highest standards of transparency, ethics, and accountability in all business practices.',
    },
  ];

  return (
    <section id="sustainability" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-[#DAB428] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl text-[#A42A28] mb-4">
            Sustainability & ESG
          </h2>
          <p className="text-lg text-[#555556] max-w-2xl mx-auto">
            Building a sustainable future through responsible corporate practices
          </p>
        </div>

        {/* Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 h-80 overflow-hidden"
        >
          <img
            src={sustainabilityImage}
            alt="Sustainable architecture"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-3 gap-12">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#A42A28] mb-6">
                  <Icon className="w-10 h-10 text-[#DAB428]" />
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