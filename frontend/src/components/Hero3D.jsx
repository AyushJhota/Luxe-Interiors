import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

const Hero3D = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePosition({ x: x * 10, y: y * 10 });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden bg-luxe-bg"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          style={{
            rotateX: -mousePosition.y,
            rotateY: mousePosition.x,
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 30 }}
          className="w-full h-full tilt-container"
        >
          <img
            src="https://static.prod-images.emergentagent.com/jobs/12bfb982-1619-4450-9f8f-ebde1f581830/images/a125e1d443bb17e45bc42c6c15cbbbff0ab9e7b665b9bbb00f62bae0dd6a5f5c.png"
            alt="Luxury Interior Design"
            className="w-full h-full object-cover"
          />
        </motion.div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-luxe-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex items-center px-6 md:px-12 lg:px-24"
      >
        <div className="max-w-4xl">
          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-6"
          >
            Award-Winning Interior Design Studio
          </motion.span>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter leading-none text-luxe-text"
          >
            Transforming <br />
            <span className="text-luxe-primary">Spaces</span>, <br />
            Elevating Lives
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 text-lg sm:text-xl text-luxe-muted max-w-xl leading-relaxed"
          >
            We craft bespoke interiors that blend timeless elegance with contemporary sophistication. 
            Every space tells your unique story.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-10"
          >
            <Link
              to="/portfolio"
              data-testid="hero-cta-explore"
              className="group flex items-center gap-3 px-8 py-4 bg-luxe-primary text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-luxe-primary-hover transition-all duration-300 btn-shine"
            >
              Explore Our Work
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              data-testid="hero-cta-video"
              className="group flex items-center gap-3 px-8 py-4 border border-white/20 text-luxe-text text-xs tracking-[0.2em] uppercase font-medium hover:border-luxe-primary hover:text-luxe-primary transition-all duration-300"
            >
              <Play size={16} />
              Watch Showreel
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-[0.2em] uppercase text-luxe-muted">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-luxe-primary to-transparent" />
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-32 right-12 w-px h-24 bg-gradient-to-b from-luxe-primary/50 to-transparent hidden lg:block" />
      <div className="absolute top-32 right-12 w-24 h-px bg-gradient-to-l from-luxe-primary/50 to-transparent hidden lg:block" />
    </section>
  );
};

export default Hero3D;
