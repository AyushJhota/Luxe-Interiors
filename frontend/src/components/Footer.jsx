import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  const quickLinks = [
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Services', path: '/services' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-luxe-surface border-t border-white/5">
      <div className="px-6 md:px-12 lg:px-24 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              data-testid="footer-logo"
              className="font-serif text-3xl font-light tracking-tight text-luxe-text"
            >
              Luxe <span className="text-luxe-primary">Interiors</span>
            </Link>
            <p className="mt-6 text-luxe-muted text-base leading-relaxed">
              Transforming spaces into extraordinary experiences. Where luxury meets functionality.
            </p>
            <div className="flex items-center space-x-4 mt-8">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  data-testid={`footer-social-${social.label.toLowerCase()}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 text-luxe-muted hover:text-luxe-primary hover:border-luxe-primary transition-all duration-300"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    className="text-luxe-muted hover:text-luxe-text transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
              Services
            </h4>
            <ul className="space-y-4">
              <li>
                <span className="text-luxe-muted">Full-Service Design</span>
              </li>
              <li>
                <span className="text-luxe-muted">Consultations</span>
              </li>
              <li>
                <span className="text-luxe-muted">E-Design</span>
              </li>
              <li>
                <span className="text-luxe-muted">Commercial Spaces</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-luxe-primary font-medium mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-luxe-primary mt-1 flex-shrink-0" />
                <span className="text-luxe-muted">
                  123 Design District<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-luxe-primary flex-shrink-0" />
                <span className="text-luxe-muted">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-luxe-primary flex-shrink-0" />
                <span className="text-luxe-muted">hello@luxeinteriors.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-luxe-muted text-sm">
            &copy; {currentYear} Luxe Interiors. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <a href="#" className="text-luxe-muted hover:text-luxe-text transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-luxe-muted hover:text-luxe-text transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
