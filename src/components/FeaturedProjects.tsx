import { motion } from 'motion/react';
import { useInView } from './useInView';

interface FeaturedProjectsProps {
  projectImages: {
    airport: string;
    hotel: string;
    infrastructure: string;
    realEstate: string;
  };
}

export function FeaturedProjects({ projectImages }: FeaturedProjectsProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const projects = [
    {
      image: projectImages.airport,
      title: 'Phnom Penh International Airport',
      description: 'State-of-the-art aviation gateway connecting Cambodia to the world',
    },
    {
      image: projectImages.realEstate,
      title: 'Canadia Tower',
      description: 'Premium mixed-use development in the heart of Phnom Penh',
    },
    {
      image: projectImages.hotel,
      title: 'Luxury Hotel & Resort Collection',
      description: 'World-class hospitality destinations across Cambodia',
    },
    {
      image: projectImages.infrastructure,
      title: 'Infrastructure Development',
      description: 'Critical urban infrastructure projects supporting national growth',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#E3D7BD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-[#DAB428] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl text-[#A42A28] mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-[#555556] max-w-2xl mx-auto">
            Landmark developments that define Cambodia's modern landscape
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-96 overflow-hidden cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#A42A28] via-[#A42A28]/50 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.description}
                </p>
              </div>
              <div className="absolute top-0 left-0 w-0 h-1 bg-[#DAB428] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}