import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-luxe-surface relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url('https://static.prod-images.emergentagent.com/jobs/12bfb982-1619-4450-9f8f-ebde1f581830/images/a125e1d443bb17e45bc42c6c15cbbbff0ab9e7b665b9bbb00f62bae0dd6a5f5c.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
        >
          Start Your Journey
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight leading-tight text-luxe-text mb-8"
        >
          Ready to Transform <br />
          Your <span className="text-luxe-primary">Space</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-luxe-muted text-base sm:text-lg leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          Let's discuss your vision and create something extraordinary together. 
          Book a complimentary consultation with our design team today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            data-testid="cta-book-consultation"
            className="group flex items-center gap-3 px-10 py-5 bg-luxe-primary text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-luxe-primary-hover transition-all duration-300 btn-shine"
          >
            Book a Consultation
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/portfolio"
            data-testid="cta-view-portfolio"
            className="px-10 py-5 border border-white/20 text-luxe-text text-xs tracking-[0.2em] uppercase font-medium hover:border-luxe-primary hover:text-luxe-primary transition-all duration-300"
          >
            View Our Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
