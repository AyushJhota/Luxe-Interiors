import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'The Penthouse Suite',
    category: 'Residential',
    location: 'Manhattan, NY',
    image: 'https://images.unsplash.com/photo-1639059790587-95625e6b764c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc1NTQ4MDAyfDA&ixlib=rb-4.1.0&q=85',
    size: 'large',
  },
  {
    id: 2,
    title: 'Modern Sanctuary',
    category: 'Bathroom',
    location: 'Los Angeles, CA',
    image: 'https://static.prod-images.emergentagent.com/jobs/12bfb982-1619-4450-9f8f-ebde1f581830/images/9d9607180fc9a8fcc1c0550d6d6e82f242c70df32d3b021f81f216dcf555c690.png',
    size: 'small',
  },
  {
    id: 3,
    title: 'Grand Living',
    category: 'Living Room',
    location: 'Miami, FL',
    image: 'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    size: 'small',
  },
  {
    id: 4,
    title: 'Elegance Redefined',
    category: 'Residential',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1638284457192-27d3d0ec51aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc1NTQ4MDAyfDA&ixlib=rb-4.1.0&q=85',
    size: 'medium',
  },
];

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const sizeClasses = {
    large: 'md:col-span-2 md:row-span-2',
    medium: 'md:col-span-2',
    small: 'md:col-span-1',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className={`group relative overflow-hidden border border-white/10 ${sizeClasses[project.size]}`}
    >
      <Link
        to={`/portfolio/${project.id}`}
        data-testid={`featured-project-${project.id}`}
        className="block h-full min-h-[300px] md:min-h-[400px]"
      >
        {/* Image */}
        <div className="absolute inset-0 img-hover-zoom">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
          <span className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-2">
            {project.category}
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-light text-luxe-text group-hover:text-luxe-primary transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-luxe-muted text-sm mt-2">{project.location}</p>

          {/* Hover Arrow */}
          <div className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-white/20 text-luxe-text opacity-0 group-hover:opacity-100 group-hover:border-luxe-primary group-hover:text-luxe-primary transition-all duration-300">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const FeaturedProjects = () => {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-luxe-bg">
      {/* Section Header */}
      <div ref={titleRef} className="mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
        >
          Featured Projects
        </motion.span>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-none text-luxe-text"
          >
            Our Latest <br />
            <span className="text-luxe-primary">Masterpieces</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/portfolio"
              data-testid="view-all-projects-link"
              className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-luxe-muted hover:text-luxe-primary transition-colors duration-300"
            >
              View All Projects
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
