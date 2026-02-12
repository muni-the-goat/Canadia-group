import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import { useInView } from './useInView';

interface NewsProps {
  newsImages: {
    education: string;
    infrastructure: string;
    airport: string;
  };
}

export function News({ newsImages }: NewsProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const newsItems = [
    {
      image: newsImages.airport,
      title: 'Canadia Group Expands Aviation Infrastructure Portfolio',
      date: 'February 10, 2026',
      excerpt: 'Strategic investment in new regional airports to enhance connectivity across Southeast Asia.',
    },
    {
      image: newsImages.infrastructure,
      title: 'Sustainable Development Initiative Launched',
      date: 'February 5, 2026',
      excerpt: 'New $500M commitment to green infrastructure and renewable energy projects across Cambodia.',
    },
    {
      image: newsImages.education,
      title: 'Education Expansion Program Announced',
      date: 'January 28, 2026',
      excerpt: 'Partnership with international institutions to establish new schools and training centers.',
    },
  ];

  return (
    <section id="news" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-[#DAB428] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl text-[#A42A28] mb-4">
            News & Updates
          </h2>
          <p className="text-lg text-[#555556] max-w-2xl mx-auto">
            Latest developments and announcements from Canadia Group
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center text-sm text-[#555556] mb-3">
                <Calendar className="w-4 h-4 mr-2" />
                {item.date}
              </div>
              <h3 className="text-2xl text-[#A42A28] mb-3 group-hover:text-[#DAB428] transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-[#555556] leading-relaxed">
                {item.excerpt}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="border-2 border-[#A42A28] text-[#A42A28] px-8 py-3 hover:bg-[#A42A28] hover:text-white transition-all duration-200 font-medium tracking-wide">
            View All News
          </button>
        </div>
      </div>
    </section>
  );
}