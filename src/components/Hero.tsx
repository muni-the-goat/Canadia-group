import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  heroImage: string;
}

export function Hero({ heroImage }: HeroProps) {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const scrollToBusinesses = () => {
    const element = document.getElementById('businesses');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Canadia Group"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 60%' }}
        />
        {/* Red overlay with gradient for better readability */}
        <div className="absolute inset-0 bg-[#A42A28] opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#212721]/40 via-transparent to-[#212721]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight leading-tight">
            Building Cambodia's <span className="text-[#DAB428]">Future</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg md:text-xl text-[#F5F5F5] mb-28 max-w-4xl mx-auto leading-relaxed text-center"
        >
          As Cambodia's leading conglomerate, Canadia Group drives sustainable economic growth through strategic investments in banking, infrastructure, real estate, and essential services that shape the nation's development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToBusinesses}
            className="bg-[#DAB428] text-[#212721] px-10 py-4 text-lg hover:bg-[#C5A11F] transition-all duration-300 font-semibold tracking-wide w-full sm:w-auto shadow-xl hover:shadow-2xl"
          >
            Explore Our Businesses
          </button>
          <button
            onClick={scrollToProjects}
            className="border-2 border-white bg-transparent text-white px-10 py-4 text-lg hover:bg-white hover:text-[#A42A28] transition-all duration-300 font-semibold tracking-wide w-full sm:w-auto"
          >
            View Projects
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1, duration: 1 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/80 hover:text-[#DAB428] transition-colors"
        aria-label="Scroll to next section"
      >
        <ChevronDown size={40} />
      </motion.button>
    </section>
  );
}