import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const AboutPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-luxe-bg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/8082330/pexels-photo-8082330.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Luxe Interiors Studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxe-bg/30 to-transparent" />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-luxe-primary/30 hidden lg:block" />
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-luxe-primary/10 hidden lg:block" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
          <span className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4">
            About Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight text-luxe-text mb-8">
            Where Vision <br />
            Meets <span className="text-luxe-primary">Craftsmanship</span>
          </h2>
          <p className="text-luxe-muted text-base sm:text-lg leading-relaxed mb-8">
            At Luxe Interiors, we believe that exceptional design is born from a deep understanding 
            of how people live. Our approach combines timeless elegance with contemporary innovation, 
            creating spaces that are both beautiful and functional.
          </p>
          <p className="text-luxe-muted text-base sm:text-lg leading-relaxed mb-10">
            With over two decades of experience, our team of award-winning designers transforms 
            ordinary spaces into extraordinary environments that reflect your unique personality and lifestyle.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mb-10 pb-10 border-b border-white/10">
            {[
              { value: '20+', label: 'Years Experience' },
              { value: '500+', label: 'Projects Completed' },
              { value: '50+', label: 'Design Awards' },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="font-serif text-3xl sm:text-4xl font-light text-luxe-primary">
                  {stat.value}
                </span>
                <p className="text-luxe-muted text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            data-testid="about-learn-more-link"
            className="group inline-flex items-center gap-3 text-sm tracking-[0.15em] uppercase text-luxe-text hover:text-luxe-primary transition-colors duration-300"
          >
            Learn More About Us
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
