import { motion } from 'motion/react';
import { useInView } from './useInView';

interface AboutProps {
  aboutImage: string;
}

export function About({ aboutImage }: AboutProps) {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4">
              <div className="w-16 h-1 bg-[#DAB428]" />
            </div>
            <h2 className="text-4xl md:text-5xl text-[#A42A28] mb-6">
              About Canadia Group
            </h2>
            <p className="text-lg text-[#555556] mb-6 leading-relaxed">
              Founded with a vision to drive Cambodia's economic transformation, Canadia Group has emerged as the nation's premier conglomerate. Through our subsidiaries—Overseas Cambodian Investment Corporation (OCIC) and Canadia Investment Holding (CIH)—we operate across diverse sectors critical to national development.
            </p>
            <p className="text-lg text-[#555556] mb-8 leading-relaxed">
              Our integrated approach combines financial services, infrastructure development, real estate, education, and hospitality to create lasting value for Cambodia and its people. With a commitment to excellence and sustainable growth, we continue to set new standards in corporate leadership.
            </p>
            <button className="border-2 border-[#A42A28] text-[#A42A28] px-8 py-3 hover:bg-[#A42A28] hover:text-white transition-all duration-200 font-medium tracking-wide">
              Learn More
            </button>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative h-[500px]"
          >
            <img
              src={aboutImage}
              alt="Corporate handshake"
              className="w-full h-full object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border-4 border-[#DAB428] -z-10 hidden md:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}