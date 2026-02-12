import { motion } from 'motion/react';
import { useInView } from './useInView';

export function CTA() {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-32 bg-[#A42A28] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, #DAB428 25%, transparent 25%), linear-gradient(-45deg, #DAB428 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #DAB428 75%), linear-gradient(-45deg, transparent 75%, #DAB428 75%)',
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px'
        }} />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl text-white mb-8">
            Investing in Cambodia's Long-Term Growth
          </h2>
          <p className="text-xl text-[#F5F5F5] mb-10 leading-relaxed">
            Partner with Cambodia's leading conglomerate to unlock opportunities in Southeast Asia's fastest-growing economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="bg-[#DAB428] text-[#212721] px-10 py-4 text-lg hover:bg-[#C5A11F] transition-all duration-200 font-medium tracking-wide"
            >
              Contact Us
            </button>
            <button className="border-2 border-white text-white px-10 py-4 text-lg hover:bg-white hover:text-[#A42A28] transition-all duration-200 font-medium tracking-wide">
              Investor Relations
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}