import { motion } from 'motion/react';
import { useInView } from './useInView';

interface LeadershipProps {
  leaderImage: string;
}

export function Leadership({ leaderImage }: LeadershipProps) {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="leadership" className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={leaderImage}
              alt="Chairman"
              className="w-full h-[600px] object-cover shadow-2xl"
            />
            <div className="absolute -top-6 -right-6 w-48 h-48 border-4 border-[#DAB428] -z-10 hidden md:block" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4">
              <div className="w-16 h-1 bg-[#DAB428]" />
            </div>
            <h2 className="text-4xl md:text-5xl text-[#A42A28] mb-6">
              Leadership & Governance
            </h2>
            <p className="text-lg text-[#555556] mb-6 leading-relaxed italic border-l-4 border-[#DAB428] pl-6">
              "Our commitment extends beyond business success. We are dedicated to building a prosperous Cambodia through sustainable development, ethical leadership, and unwavering service to our nation."
            </p>
            <div className="mb-8">
              <p className="text-xl text-[#A42A28] mb-1">
                Pung Kheav Se
              </p>
              <p className="text-[#555556]">
                Chairman, Canadia Group
              </p>
            </div>
            <p className="text-[#555556] mb-8 leading-relaxed">
              Under visionary leadership, Canadia Group has established itself as Cambodia's most trusted and innovative conglomerate. Our governance framework ensures transparency, accountability, and long-term value creation for all stakeholders.
            </p>
            <button className="border-2 border-[#A42A28] text-[#A42A28] px-8 py-3 hover:bg-[#A42A28] hover:text-white transition-all duration-200 font-medium tracking-wide">
              View Leadership & Governance
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}