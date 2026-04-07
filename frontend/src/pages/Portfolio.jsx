import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Filter } from 'lucide-react';

const allProjects = [
  {
    id: 1,
    title: 'The Penthouse Suite',
    category: 'Living Room',
    style: 'Modern',
    location: 'Manhattan, NY',
    image: 'https://images.unsplash.com/photo-1639059790587-95625e6b764c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc1NTQ4MDAyfDA&ixlib=rb-4.1.0&q=85',
    year: '2024',
  },
  {
    id: 2,
    title: 'Modern Sanctuary',
    category: 'Bathroom',
    style: 'Minimalist',
    location: 'Los Angeles, CA',
    image: 'https://static.prod-images.emergentagent.com/jobs/12bfb982-1619-4450-9f8f-ebde1f581830/images/9d9607180fc9a8fcc1c0550d6d6e82f242c70df32d3b021f81f216dcf555c690.png',
    year: '2024',
  },
  {
    id: 3,
    title: 'Grand Living',
    category: 'Living Room',
    style: 'Classic',
    location: 'Miami, FL',
    image: 'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    year: '2023',
  },
  {
    id: 4,
    title: 'Elegance Redefined',
    category: 'Living Room',
    style: 'Modern',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1638284457192-27d3d0ec51aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc1NTQ4MDAyfDA&ixlib=rb-4.1.0&q=85',
    year: '2023',
  },
  {
    id: 5,
    title: 'Urban Retreat Kitchen',
    category: 'Kitchen',
    style: 'Industrial',
    location: 'Brooklyn, NY',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=60',
    year: '2024',
  },
  {
    id: 6,
    title: 'Executive Office',
    category: 'Office',
    style: 'Modern',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60',
    year: '2023',
  },
  {
    id: 7,
    title: 'Master Bedroom Suite',
    category: 'Bedroom',
    style: 'Minimalist',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=60',
    year: '2024',
  },
  {
    id: 8,
    title: 'Coastal Living Room',
    category: 'Living Room',
    style: 'Classic',
    location: 'Malibu, CA',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60',
    year: '2023',
  },
];

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office'];
const styles = ['All', 'Modern', 'Minimalist', 'Classic', 'Industrial'];

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <Link
        to={`/portfolio/${project.id}`}
        data-testid={`portfolio-project-${project.id}`}
        className="block"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="w-full">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.15em] uppercase text-luxe-primary">
                  {project.style}
                </span>
                <div className="w-10 h-10 flex items-center justify-center border border-luxe-primary text-luxe-primary">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="pt-5">
          <span className="text-xs tracking-[0.2em] uppercase text-luxe-muted">
            {project.category} — {project.year}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-light text-luxe-text mt-2 group-hover:text-luxe-primary transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-luxe-muted text-sm mt-1">{project.location}</p>
        </div>
      </Link>
    </motion.div>
  );
};

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const filteredProjects = allProjects.filter((project) => {
    const categoryMatch = selectedCategory === 'All' || project.category === selectedCategory;
    const styleMatch = selectedStyle === 'All' || project.style === selectedStyle;
    return categoryMatch && styleMatch;
  });

  return (
    <main className="page-transition pt-20" data-testid="portfolio-page">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div ref={headerRef}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Our Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-none text-luxe-text"
          >
            Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-luxe-muted text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Explore our collection of meticulously designed spaces. Each project 
            represents a unique collaboration between our vision and our clients' dreams.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-12 lg:px-24 pb-12">
        <div className="flex flex-wrap items-center gap-4 pb-8 border-b border-white/10">
          {/* Mobile Filter Toggle */}
          <button
            data-testid="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 border border-white/20 text-luxe-text text-sm"
          >
            <Filter size={16} />
            Filters
          </button>

          {/* Category Filters */}
          <div className={`${showFilters ? 'flex' : 'hidden md:flex'} flex-wrap gap-2 w-full md:w-auto`}>
            <span className="text-xs tracking-[0.15em] uppercase text-luxe-muted mr-2 self-center">
              Room:
            </span>
            {categories.map((category) => (
              <button
                key={category}
                data-testid={`filter-category-${category.toLowerCase().replace(' ', '-')}`}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-luxe-primary text-black'
                    : 'border border-white/20 text-luxe-muted hover:border-luxe-primary hover:text-luxe-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Style Filters */}
          <div className={`${showFilters ? 'flex' : 'hidden md:flex'} flex-wrap gap-2 w-full md:w-auto md:ml-6`}>
            <span className="text-xs tracking-[0.15em] uppercase text-luxe-muted mr-2 self-center">
              Style:
            </span>
            {styles.map((style) => (
              <button
                key={style}
                data-testid={`filter-style-${style.toLowerCase()}`}
                onClick={() => setSelectedStyle(style)}
                className={`px-4 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  selectedStyle === style
                    ? 'bg-luxe-primary text-black'
                    : 'border border-white/20 text-luxe-muted hover:border-luxe-primary hover:text-luxe-primary'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="py-6 text-luxe-muted text-sm">
          Showing {filteredProjects.length} projects
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 lg:px-24 pb-24 md:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${selectedStyle}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-luxe-muted text-lg">No projects found matching your criteria.</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Portfolio;
