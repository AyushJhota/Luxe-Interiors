import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, Palette, Hammer } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Consult',
    description: 'We begin with an in-depth consultation to understand your vision, lifestyle, and aspirations for your space.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Design',
    description: 'Our team crafts a comprehensive design plan, including 3D visualizations, material selections, and detailed specifications.',
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Execute',
    description: 'We bring your vision to life with meticulous attention to detail, managing every aspect from procurement to final installation.',
  },
];

const ProcessOverview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-luxe-surface relative overflow-hidden"
    >
      {/* Background Texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://static.prod-images.emergentagent.com/jobs/12bfb982-1619-4450-9f8f-ebde1f581830/images/d0c043f71fa3e41a029ff7372cbd2d0e45dc84ef1c49f89be1c36f402c1ae2c5.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-luxe-surface/95" />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Our Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-none text-luxe-text"
          >
            How We <span className="text-luxe-primary">Work</span>
          </motion.h2>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
              className="relative group"
            >
              {/* Connecting Line (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] right-0 h-px bg-gradient-to-r from-luxe-primary/50 to-transparent" />
              )}

              <div className="p-8 md:p-10 border border-white/10 bg-luxe-glass backdrop-blur-sm group-hover:border-luxe-primary/30 transition-all duration-500">
                {/* Step Number */}
                <span className="font-serif text-6xl md:text-7xl font-light text-luxe-primary/20 absolute top-4 right-4">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center border border-luxe-primary/30 text-luxe-primary mb-6">
                  <step.icon size={24} />
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-luxe-text mb-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-luxe-muted text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessOverview;
