import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Sparkles } from 'lucide-react';

const teamMembers = [
  {
    name: 'Victoria Sterling',
    role: 'Founder & Principal Designer',
    bio: 'With over 20 years of experience, Victoria founded Luxe Interiors with a vision to create spaces that transcend trends and stand the test of time.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'James Chen',
    role: 'Senior Interior Designer',
    bio: 'James brings a unique perspective combining Eastern and Western design philosophies, creating harmonious spaces that honor cultural aesthetics.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Sophia Martinez',
    role: 'Design Director',
    bio: 'A graduate of Parsons, Sophia leads our design team with an eye for detail and a passion for sustainable, innovative materials.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Marcus Thompson',
    role: 'Project Manager',
    bio: 'Marcus ensures every project runs smoothly, coordinating between clients, vendors, and contractors with exceptional organizational skills.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face',
  },
];

const awards = [
  { year: '2024', title: 'Best Luxury Interior Design Firm', org: 'Design Excellence Awards' },
  { year: '2024', title: 'Sustainable Design Innovation', org: 'Green Building Council' },
  { year: '2023', title: 'Designer of the Year', org: 'Interior Design Magazine' },
  { year: '2023', title: 'Best Residential Project', org: 'AD100' },
  { year: '2022', title: 'Innovation in Design', org: 'ASID Awards' },
];

const About = () => {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const storyRef = useRef(null);
  const isStoryInView = useInView(storyRef, { once: true, margin: '-100px' });

  const teamRef = useRef(null);
  const isTeamInView = useInView(teamRef, { once: true, margin: '-100px' });

  const awardsRef = useRef(null);
  const isAwardsInView = useInView(awardsRef, { once: true, margin: '-100px' });

  return (
    <main className="page-transition pt-20" data-testid="about-page">
      {/* Hero Section */}
      <section ref={heroRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
            >
              About Us
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-none text-luxe-text"
            >
              Crafting Dreams <br />
              <span className="text-luxe-primary">Since 2004</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 text-luxe-muted text-base sm:text-lg leading-relaxed"
            >
              Luxe Interiors is an award-winning interior design studio dedicated to creating 
              extraordinary spaces that reflect the unique personalities and lifestyles of our clients.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-8 mt-12"
            >
              {[
                { value: '20+', label: 'Years' },
                { value: '500+', label: 'Projects' },
                { value: '50+', label: 'Awards' },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-serif text-3xl sm:text-4xl font-light text-luxe-primary">
                    {stat.value}
                  </span>
                  <p className="text-luxe-muted text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8082330/pexels-photo-8082330.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Luxe Interiors Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 border border-luxe-primary/30 hidden lg:block" />
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section ref={storyRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-surface">
        <div className="max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Our Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight text-luxe-text mb-8"
          >
            The Art of <span className="text-luxe-primary">Living Well</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-start"
            >
              <Award size={32} className="text-luxe-primary mb-4" />
              <h4 className="font-serif text-xl font-light text-luxe-text mb-3">Our Philosophy</h4>
              <p className="text-luxe-muted text-base leading-relaxed">
                We believe that great design is born from understanding—understanding how you 
                live, what you love, and what makes a space feel like home.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col items-start"
            >
              <Users size={32} className="text-luxe-primary mb-4" />
              <h4 className="font-serif text-xl font-light text-luxe-text mb-3">Our Approach</h4>
              <p className="text-luxe-muted text-base leading-relaxed">
                Every project begins with listening. We take the time to understand your 
                vision, then translate it into spaces that exceed your expectations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col items-start"
            >
              <Sparkles size={32} className="text-luxe-primary mb-4" />
              <h4 className="font-serif text-xl font-light text-luxe-text mb-3">Our Promise</h4>
              <p className="text-luxe-muted text-base leading-relaxed">
                We are committed to delivering exceptional design, uncompromising quality, 
                and a seamless experience from first consultation to final reveal.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
          >
            Our Team
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-none text-luxe-text"
          >
            Meet the <span className="text-luxe-primary">Experts</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-luxe-primary/0 group-hover:bg-luxe-primary/10 transition-all duration-500" />
              </div>
              <h4 className="font-serif text-xl font-light text-luxe-text">{member.name}</h4>
              <p className="text-luxe-primary text-xs tracking-[0.15em] uppercase mt-1 mb-3">
                {member.role}
              </p>
              <p className="text-luxe-muted text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Awards Section */}
      <section ref={awardsRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isAwardsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs tracking-[0.3em] uppercase text-luxe-primary font-medium mb-4"
            >
              Recognition
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isAwardsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight text-luxe-text mb-8"
            >
              Awards & <br />
              <span className="text-luxe-primary">Accolades</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isAwardsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-luxe-muted text-base sm:text-lg leading-relaxed"
            >
              Our commitment to excellence has been recognized by leading industry 
              organizations worldwide. These accolades reflect our team's dedication 
              to pushing the boundaries of design.
            </motion.p>
          </div>

          <div className="space-y-6">
            {awards.map((award, index) => (
              <motion.div
                key={`${award.year}-${award.title}`}
                initial={{ opacity: 0, x: 40 }}
                animate={isAwardsInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-6 p-6 border border-white/10 hover:border-luxe-primary/30 transition-colors duration-300"
              >
                <span className="font-serif text-2xl font-light text-luxe-primary">
                  {award.year}
                </span>
                <div>
                  <h4 className="text-luxe-text font-medium mb-1">{award.title}</h4>
                  <p className="text-luxe-muted text-sm">{award.org}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-luxe-bg">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight text-luxe-text mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-luxe-muted text-base sm:text-lg mb-10">
            We'd love to hear about your vision. Get in touch for a complimentary consultation.
          </p>
          <Link
            to="/contact"
            data-testid="about-cta-contact"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-luxe-primary text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-luxe-primary-hover transition-all duration-300"
          >
            Contact Us
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
