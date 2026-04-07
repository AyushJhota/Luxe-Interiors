import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Luxe Interiors transformed our penthouse into a masterpiece. Their attention to detail and understanding of our lifestyle was remarkable. Every room tells a story.",
    author: "Alexandra Chen",
    role: "Homeowner, Manhattan",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 2,
    quote: "Working with the Luxe team was an absolute pleasure. They took our vague ideas and turned them into a cohesive, stunning design that exceeded our expectations.",
    author: "Michael Roberts",
    role: "CEO, Tech Startup",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 3,
    quote: "The level of professionalism and creativity at Luxe Interiors is unmatched. Our office space now reflects our brand perfectly and inspires our team daily.",
    author: "Sarah Mitchell",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-luxe-bg"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-none text-luxe-text"
          >
            What Our <span className="text-luxe-primary">Clients</span> Say
          </motion.h2>
        </div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <div className="testimonial-card p-8 md:p-12 lg:p-16 border border-white/10">
            {/* Quote Icon */}
            <Quote size={48} className="text-luxe-primary/20 mb-8" />

            {/* Testimonial Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-luxe-text mb-10">
                  "{testimonials[currentIndex].quote}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].author}
                    className="w-14 h-14 object-cover"
                  />
                  <div>
                    <p className="text-luxe-text font-medium">
                      {testimonials[currentIndex].author}
                    </p>
                    <p className="text-luxe-muted text-sm">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-10 border-t border-white/10">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    data-testid={`testimonial-dot-${index}`}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-luxe-primary w-6'
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  data-testid="testimonial-prev"
                  onClick={prevTestimonial}
                  className="w-12 h-12 flex items-center justify-center border border-white/20 text-luxe-text hover:border-luxe-primary hover:text-luxe-primary transition-all duration-300"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  data-testid="testimonial-next"
                  onClick={nextTestimonial}
                  className="w-12 h-12 flex items-center justify-center border border-white/20 text-luxe-text hover:border-luxe-primary hover:text-luxe-primary transition-all duration-300"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
