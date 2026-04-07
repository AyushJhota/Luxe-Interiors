import { useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, Calendar, Ruler, ChevronLeft, ChevronRight } from 'lucide-react';

const projectsData = {
  1: {
    id: 1,
    title: 'The Penthouse Suite',
    category: 'Living Room',
    style: 'Modern',
    location: 'Manhattan, NY',
    year: '2024',
    area: '4,500 sq ft',
    duration: '8 months',
    challenge: 'Transform a dated penthouse into a contemporary sanctuary that maximizes the breathtaking city views while creating intimate, functional living spaces for a family of four.',
    solution: 'We designed an open-concept living area with floor-to-ceiling windows, using a neutral palette accented with brass and deep navy to create warmth. Custom millwork provides hidden storage while maintaining clean lines. The result is a sophisticated space that feels both expansive and inviting.',
    images: [
      'https://images.unsplash.com/photo-1639059790587-95625e6b764c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc1NTQ4MDAyfDA&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 8,
    next: 2,
  },
  2: {
    id: 2,
    title: 'Modern Sanctuary',
    category: 'Bathroom',
    style: 'Minimalist',
    location: 'Los Angeles, CA',
    year: '2024',
    area: '350 sq ft',
    duration: '3 months',
    challenge: 'Create a spa-like bathroom retreat that incorporates natural materials while maintaining a minimalist aesthetic and addressing challenging plumbing constraints.',
    solution: 'We specified dark marble and brushed brass fixtures to create a luxurious yet serene atmosphere. A freestanding tub became the focal point, with a custom vanity featuring waterfall edges. Hidden LED lighting creates an ambient glow that enhances the spa-like experience.',
    images: [
      'https://static.prod-images.emergentagent.com/jobs/12bfb982-1619-4450-9f8f-ebde1f581830/images/9d9607180fc9a8fcc1c0550d6d6e82f242c70df32d3b021f81f216dcf555c690.png',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 1,
    next: 3,
  },
  3: {
    id: 3,
    title: 'Grand Living',
    category: 'Living Room',
    style: 'Classic',
    location: 'Miami, FL',
    year: '2023',
    area: '3,200 sq ft',
    duration: '6 months',
    challenge: 'Blend timeless elegance with coastal influences to create a living space that honors the client\'s love of traditional design while embracing the Miami lifestyle.',
    solution: 'We curated a palette of soft creams, coastal blues, and natural textures. Statement pieces include a custom channeled sofa and hand-painted wallpaper in the dining area. Large-scale artwork and sculptural lighting add contemporary touches to the classic foundation.',
    images: [
      'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 2,
    next: 4,
  },
  4: {
    id: 4,
    title: 'Elegance Redefined',
    category: 'Living Room',
    style: 'Modern',
    location: 'Chicago, IL',
    year: '2023',
    area: '2,800 sq ft',
    duration: '5 months',
    challenge: 'Transform a historic loft into a modern living space while preserving original architectural details and accommodating a growing art collection.',
    solution: 'We restored original exposed brick and timber beams while introducing contemporary furniture and custom art display systems. A floating staircase connects the two levels, and strategic lighting highlights both the architecture and artwork.',
    images: [
      'https://images.unsplash.com/photo-1638284457192-27d3d0ec51aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc1NTQ4MDAyfDA&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 3,
    next: 5,
  },
  5: {
    id: 5,
    title: 'Urban Retreat Kitchen',
    category: 'Kitchen',
    style: 'Industrial',
    location: 'Brooklyn, NY',
    year: '2024',
    area: '450 sq ft',
    duration: '4 months',
    challenge: 'Design a chef\'s kitchen in a converted warehouse that balances industrial character with warmth and functionality for daily family cooking.',
    solution: 'We paired professional-grade appliances with reclaimed wood shelving and a waterfall marble island. The industrial lighting fixtures are balanced by warm brass accents and live-edge wood elements. A hidden pantry maximizes storage without compromising the open aesthetic.',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 4,
    next: 6,
  },
  6: {
    id: 6,
    title: 'Executive Office',
    category: 'Office',
    style: 'Modern',
    location: 'San Francisco, CA',
    year: '2023',
    area: '1,200 sq ft',
    duration: '3 months',
    challenge: 'Create an executive office that projects authority and sophistication while providing a comfortable, productive environment for long working hours.',
    solution: 'We designed a layered space with distinct zones for focused work, meetings, and relaxation. Rich wood paneling provides warmth, while a statement desk and ergonomic seating ensure comfort. Custom bookcases display personal items alongside professional achievements.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 5,
    next: 7,
  },
  7: {
    id: 7,
    title: 'Master Bedroom Suite',
    category: 'Bedroom',
    style: 'Minimalist',
    location: 'Seattle, WA',
    year: '2024',
    area: '600 sq ft',
    duration: '4 months',
    challenge: 'Design a master suite that serves as a peaceful retreat from the busy lives of two working professionals, incorporating a sitting area and spa-like bathroom.',
    solution: 'We created distinct zones using subtle changes in floor levels and strategic lighting. The bedroom features a floating bed platform with integrated nightstands. Soft, tactile materials throughout—linen, wool, and natural stone—create a cocoon-like atmosphere for rest.',
    images: [
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 6,
    next: 8,
  },
  8: {
    id: 8,
    title: 'Coastal Living Room',
    category: 'Living Room',
    style: 'Classic',
    location: 'Malibu, CA',
    year: '2023',
    area: '2,100 sq ft',
    duration: '5 months',
    challenge: 'Design a beachfront living space that embraces the stunning ocean views while protecting furnishings from intense sunlight and salt air.',
    solution: 'We specified fade-resistant performance fabrics and marine-grade finishes throughout. A neutral palette allows the ocean views to take center stage, while carefully placed mirrors amplify natural light. Retractable shades provide protection during peak sun hours.',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&auto=format&fit=crop&q=60',
    ],
    prev: 7,
    next: 1,
  },
};

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData[id];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  const contentRef = useRef(null);
  const isContentInView = useInView(contentRef, { once: true, margin: '-100px' });

  if (!project) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-luxe-text mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-luxe-primary hover:underline">
            Back to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <main className="page-transition pt-20" data-testid="project-detail-page">
      {/* Back Button */}
      <div className="px-6 md:px-12 lg:px-24 py-8">
        <Link
          to="/portfolio"
          data-testid="back-to-portfolio"
          className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-luxe-muted hover:text-luxe-primary transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>
      </div>

      {/* Hero Image Gallery */}
      <section className="px-6 md:px-12 lg:px-24 pb-16">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          <motion.img
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={project.images[currentImageIndex]}
            alt={`${project.title} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />
          
          {/* Navigation Arrows */}
          <button
            data-testid="gallery-prev"
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/50 text-white hover:bg-luxe-primary hover:text-black transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            data-testid="gallery-next"
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/50 text-white hover:bg-luxe-primary hover:text-black transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {project.images.map((_, index) => (
              <button
                key={index}
                data-testid={`gallery-dot-${index}`}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 transition-all duration-300 ${
                  index === currentImageIndex ? 'bg-luxe-primary w-6' : 'bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Project Header */}
      <section ref={headerRef} className="px-6 md:px-12 lg:px-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
            >
              {project.category} — {project.style}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-none text-luxe-text"
            >
              {project.title}
            </motion.h1>
          </div>

          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-luxe-primary" />
              <span className="text-luxe-muted">{project.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-luxe-primary" />
              <span className="text-luxe-muted">{project.year} — {project.duration}</span>
            </div>
            <div className="flex items-center gap-3">
              <Ruler size={18} className="text-luxe-primary" />
              <span className="text-luxe-muted">{project.area}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section ref={contentRef} className="px-6 md:px-12 lg:px-24 py-16 bg-luxe-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
              The Challenge
            </h3>
            <p className="text-luxe-text text-base sm:text-lg leading-relaxed">
              {project.challenge}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
              Our Solution
            </h3>
            <p className="text-luxe-text text-base sm:text-lg leading-relaxed">
              {project.solution}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Thumbnail Gallery */}
      <section className="px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-3 gap-4">
          {project.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`aspect-video overflow-hidden border-2 transition-all duration-300 ${
                index === currentImageIndex ? 'border-luxe-primary' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Navigation */}
      <section className="px-6 md:px-12 lg:px-24 py-16 border-t border-white/10">
        <div className="flex items-center justify-between">
          <Link
            to={`/portfolio/${project.prev}`}
            data-testid="prev-project-link"
            className="group flex items-center gap-3 text-luxe-muted hover:text-luxe-primary transition-colors"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm tracking-[0.15em] uppercase">Previous Project</span>
          </Link>
          <Link
            to={`/portfolio/${project.next}`}
            data-testid="next-project-link"
            className="group flex items-center gap-3 text-luxe-muted hover:text-luxe-primary transition-colors"
          >
            <span className="text-sm tracking-[0.15em] uppercase">Next Project</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
