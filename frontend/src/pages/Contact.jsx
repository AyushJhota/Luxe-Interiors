import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Linkedin, Twitter, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const projectTypes = [
  'Residential - Full Home',
  'Residential - Single Room',
  'Commercial - Office',
  'Commercial - Hospitality',
  'Consultation Only',
  'E-Design',
];

const budgetRanges = [
  'Under $25,000',
  '$25,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000 - $250,000',
  '$250,000+',
  'Not Sure Yet',
];

const timelines = [
  'Immediately',
  '1-3 months',
  '3-6 months',
  '6-12 months',
  'Flexible',
];

const Contact = () => {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Thank you! We\'ll be in touch within 24 hours.');

    // Reset form after delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        budget: '',
        timeline: '',
        message: '',
      });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <main className="page-transition pt-20" data-testid="contact-page">
      {/* Hero Section */}
      <section ref={heroRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-none text-luxe-text"
          >
            Let's Create <br />
            <span className="text-luxe-primary">Something Beautiful</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-luxe-muted text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Ready to transform your space? Fill out the form below and we'll get back 
            to you within 24 hours to schedule your complimentary consultation.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="px-6 md:px-12 lg:px-24 pb-24 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    data-testid="contact-name-input"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 focus:border-luxe-primary text-luxe-text py-3 outline-none transition-colors form-input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    data-testid="contact-email-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 focus:border-luxe-primary text-luxe-text py-3 outline-none transition-colors form-input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Phone & Project Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    data-testid="contact-phone-input"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b border-white/20 focus:border-luxe-primary text-luxe-text py-3 outline-none transition-colors form-input"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                    Project Type *
                  </label>
                  <select
                    name="projectType"
                    data-testid="contact-project-type-select"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 focus:border-luxe-primary text-luxe-text py-3 outline-none transition-colors cursor-pointer form-input"
                  >
                    <option value="" className="bg-luxe-surface">Select project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-luxe-surface">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Budget & Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    data-testid="contact-budget-select"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b border-white/20 focus:border-luxe-primary text-luxe-text py-3 outline-none transition-colors cursor-pointer form-input"
                  >
                    <option value="" className="bg-luxe-surface">Select budget range</option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range} className="bg-luxe-surface">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                    Preferred Timeline
                  </label>
                  <select
                    name="timeline"
                    data-testid="contact-timeline-select"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b border-white/20 focus:border-luxe-primary text-luxe-text py-3 outline-none transition-colors cursor-pointer form-input"
                  >
                    <option value="" className="bg-luxe-surface">Select timeline</option>
                    {timelines.map((time) => (
                      <option key={time} value={time} className="bg-luxe-surface">
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-luxe-muted mb-3">
                  Tell Us About Your Project *
                </label>
                <textarea
                  name="message"
                  data-testid="contact-message-textarea"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full bg-transparent border border-white/20 focus:border-luxe-primary text-luxe-text p-4 outline-none transition-colors resize-none form-input"
                  placeholder="Describe your vision, goals, and any specific requirements..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                data-testid="contact-submit-button"
                disabled={isSubmitting || isSubmitted}
                className={`group flex items-center justify-center gap-3 w-full md:w-auto px-12 py-5 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                  isSubmitted
                    ? 'bg-green-600 text-white'
                    : 'bg-luxe-primary text-black hover:bg-luxe-primary-hover'
                } disabled:opacity-70`}
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin w-4 h-4 border-2 border-black border-t-transparent rounded-full" />
                    Sending...
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-10">
            {/* Office Info */}
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
                Visit Our Studio
              </h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="text-luxe-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-luxe-text">123 Design District</p>
                    <p className="text-luxe-muted">New York, NY 10001</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={20} className="text-luxe-primary flex-shrink-0" />
                  <a href="tel:+15551234567" className="text-luxe-text hover:text-luxe-primary transition-colors">
                    +1 (555) 123-4567
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={20} className="text-luxe-primary flex-shrink-0" />
                  <a href="mailto:hello@luxeinteriors.com" className="text-luxe-text hover:text-luxe-primary transition-colors">
                    hello@luxeinteriors.com
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Clock size={20} className="text-luxe-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-luxe-text">Mon - Fri: 9am - 6pm</p>
                    <p className="text-luxe-muted">Sat: By appointment</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
                Follow Us
              </h3>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, href: '#', label: 'Instagram' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                  { icon: Twitter, href: '#', label: 'Twitter' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    data-testid={`contact-social-${social.label.toLowerCase()}`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 flex items-center justify-center border border-white/10 text-luxe-muted hover:text-luxe-primary hover:border-luxe-primary transition-all duration-300"
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-6 bg-luxe-surface border border-white/10">
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="/services" className="text-luxe-muted hover:text-luxe-text transition-colors">
                    View Our Services
                  </a>
                </li>
                <li>
                  <a href="/portfolio" className="text-luxe-muted hover:text-luxe-text transition-colors">
                    Browse Portfolio
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-luxe-muted hover:text-luxe-text transition-colors">
                    Meet Our Team
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="h-96 bg-luxe-surface relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&auto=format&fit=crop&q=60')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-luxe-surface/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-luxe-primary mx-auto mb-4" />
            <p className="text-luxe-text font-serif text-xl">New York Design District</p>
            <p className="text-luxe-muted text-sm mt-2">123 Design Street, NY 10001</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
