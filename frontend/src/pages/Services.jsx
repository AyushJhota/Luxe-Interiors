import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sofa, Clock, Laptop, Building2, CheckCircle } from 'lucide-react';

const services = [
  {
    id: 'full-service',
    icon: Sofa,
    title: 'Full-Service Design',
    subtitle: 'Complete Transformation',
    description: 'Our comprehensive design service handles every aspect of your project, from initial concept to final installation. We manage procurement, contractors, and every detail in between.',
    features: [
      'Initial consultation and site analysis',
      'Concept development and 3D visualizations',
      'Detailed floor plans and specifications',
      'Material and finish selections',
      'Furniture procurement and custom pieces',
      'Project management and installation',
    ],
    price: 'Starting at $15,000',
    duration: '3-12 months',
  },
  {
    id: 'consultation',
    icon: Clock,
    title: 'Design Consultations',
    subtitle: 'Expert Guidance',
    description: 'Perfect for those who want professional direction while managing their own project. Get personalized advice on layouts, colors, materials, and styling from our expert designers.',
    features: [
      '2-hour in-home or virtual session',
      'Written summary and recommendations',
      'Curated shopping list with sources',
      'Color palette suggestions',
      'Layout optimization tips',
      'Follow-up email support',
    ],
    price: '$500 per session',
    duration: '2-3 hours',
  },
  {
    id: 'e-design',
    icon: Laptop,
    title: 'E-Design',
    subtitle: 'Virtual Design Services',
    description: 'Our virtual design package brings professional interior design to your doorstep, no matter where you are. Receive a complete room design with detailed shopping lists and styling guides.',
    features: [
      '3D room visualization',
      'Detailed floor plan',
      'Complete shopping list with links',
      'Styling guide and tips',
      'Two rounds of revisions',
      'Implementation support via email',
    ],
    price: '$2,500 per room',
    duration: '2-4 weeks',
  },
  {
    id: 'commercial',
    icon: Building2,
    title: 'Commercial Spaces',
    subtitle: 'Business Interiors',
    description: 'From boutique offices to luxury hospitality spaces, we create environments that enhance productivity, impress clients, and embody your brand identity.',
    features: [
      'Workspace planning and optimization',
      'Brand-aligned design concepts',
      'Custom millwork and furnishings',
      'Lighting design and acoustics',
      'Wayfinding and signage',
      'Code compliance management',
    ],
    price: 'Custom Quote',
    duration: '4-18 months',
  },
];

const ServiceCard = ({ service, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="service-card p-8 md:p-10 border border-white/10 bg-luxe-surface"
    >
      {/* Icon */}
      <div className="w-16 h-16 flex items-center justify-center border border-luxe-primary/30 text-luxe-primary mb-6">
        <service.icon size={28} />
      </div>

      {/* Header */}
      <span className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium">
        {service.subtitle}
      </span>
      <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-luxe-text mt-2 mb-4">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-luxe-muted text-base leading-relaxed mb-6">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle size={16} className="text-luxe-primary mt-1 flex-shrink-0" />
            <span className="text-luxe-muted text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Price & Duration */}
      <div className="flex items-center justify-between pt-6 border-t border-white/10">
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-luxe-muted mb-1">Investment</p>
          <p className="text-luxe-text font-medium">{service.price}</p>
        </div>
        <div className="text-right">
          <p className="text-xs tracking-[0.15em] uppercase text-luxe-muted mb-1">Timeline</p>
          <p className="text-luxe-text font-medium">{service.duration}</p>
        </div>
      </div>

      {/* CTA */}
      <Link
        to="/contact"
        data-testid={`service-cta-${service.id}`}
        className="group flex items-center justify-center gap-2 w-full mt-8 px-6 py-4 bg-transparent border border-luxe-primary text-luxe-primary text-xs tracking-[0.2em] uppercase font-medium hover:bg-luxe-primary hover:text-black transition-all duration-300"
      >
        Get Started
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};

const Services = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const processRef = useRef(null);
  const isProcessInView = useInView(processRef, { once: true, margin: '-100px' });

  return (
    <main className="page-transition pt-20" data-testid="services-page">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div ref={headerRef} className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-none text-luxe-text"
          >
            Design Services <br />
            <span className="text-luxe-primary">Tailored to You</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-luxe-muted text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Whether you're looking for a complete home transformation or expert guidance 
            for a single room, we offer flexible services designed to meet your unique needs and budget.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-12 lg:px-24 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* Our Process */}
      <section ref={processRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-surface">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-none text-luxe-text"
          >
            Our Design <span className="text-luxe-primary">Process</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Discovery', desc: 'We learn about your lifestyle, preferences, and goals for the space.' },
            { step: '02', title: 'Concept', desc: 'Our team develops initial design concepts and mood boards for your review.' },
            { step: '03', title: 'Design', desc: 'We refine the approved concept into detailed plans and specifications.' },
            { step: '04', title: 'Realize', desc: 'We manage installation and styling to bring your vision to life.' },
          ].map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 40 }}
              animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className="text-center"
            >
              <span className="font-serif text-5xl font-light text-luxe-primary/30">
                {item.step}
              </span>
              <h4 className="font-serif text-xl font-light text-luxe-text mt-4 mb-3">
                {item.title}
              </h4>
              <p className="text-luxe-muted text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight text-luxe-text mb-6">
            Not sure which service is right for you?
          </h2>
          <p className="text-luxe-muted text-base sm:text-lg mb-10">
            Schedule a complimentary discovery call and we'll help you find the perfect solution for your project.
          </p>
          <Link
            to="/contact"
            data-testid="services-cta-main"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-luxe-primary text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-luxe-primary-hover transition-all duration-300"
          >
            Schedule a Call
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;
