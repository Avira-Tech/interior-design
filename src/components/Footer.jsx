import { motion } from 'framer-motion';
import { navigationLinks, socialLinks } from '../data/content';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-layout">
            <motion.div 
              className="footer-brand"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="footer-logo">
                <span className="logo-text">LUXE</span>
                <span className="logo-dot">.</span>
                <span className="logo-studio">STUDIO</span>
              </div>
              <p className="footer-tagline">
                Crafting timeless elegance and sophisticated spaces that inspire.
              </p>
              <div className="footer-social">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="social-link"
                    whileHover={{ y: -3, color: '#C9A96E' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="footer-links"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-nav">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              className="footer-services"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="footer-heading">Services</h4>
              <ul className="footer-nav">
                <li><a href="#" className="footer-link">Interior Design</a></li>
                <li><a href="#" className="footer-link">Space Planning</a></li>
                <li><a href="#" className="footer-link">Furniture Selection</a></li>
                <li><a href="#" className="footer-link">Lighting Design</a></li>
                <li><a href="#" className="footer-link">Project Management</a></li>
              </ul>
            </motion.div>

            <motion.div 
              className="footer-newsletter"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="footer-heading">Stay Inspired</h4>
              <p className="newsletter-text">
                Subscribe to our newsletter for design tips and project updates.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="newsletter-input"
                />
                <motion.button 
                  type="submit"
                  className="newsletter-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  →
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Luxe Studio. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#" className="legal-link">Privacy Policy</a>
              <a href="#" className="legal-link">Terms of Service</a>
              <a href="#" className="legal-link">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

