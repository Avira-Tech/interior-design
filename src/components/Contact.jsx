import { useState } from 'react';
import { motion } from 'framer-motion';
import { contactInfo } from '../data/content';
import { sectionAnimations, formAnimations } from '../utils/animations';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-layout">
          <motion.div 
            className="contact-info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionAnimations.staggerContainer}
          >
            <motion.p className="section-subtitle" variants={sectionAnimations.staggerItem}>
              Get In Touch
            </motion.p>
            <motion.h2 className="section-title" variants={sectionAnimations.staggerItem}>
              Let's Create Together
            </motion.h2>
            <motion.div className="accent-line" variants={sectionAnimations.staggerItem}></motion.div>
            <motion.p className="contact-intro" variants={sectionAnimations.staggerItem}>
              Ready to transform your space? We'd love to hear about your project. 
              Reach out to us and let's create something extraordinary.
            </motion.p>

            <div className="contact-details">
              <motion.div 
                className="contact-item"
                variants={sectionAnimations.staggerItem}
                whileHover={{ x: 10 }}
              >
                <div className="contact-icon">
                  <FiMail size={20} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${contactInfo.email}`} className="contact-value">
                    {contactInfo.email}
                  </a>
                </div>
              </motion.div>

              <motion.div 
                className="contact-item"
                variants={sectionAnimations.staggerItem}
                whileHover={{ x: 10 }}
              >
                <div className="contact-icon">
                  <FiPhone size={20} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Phone</span>
                  <a href={`tel:${contactInfo.phone}`} className="contact-value">
                    {contactInfo.phone}
                  </a>
                </div>
              </motion.div>

              <motion.div 
                className="contact-item"
                variants={sectionAnimations.staggerItem}
                whileHover={{ x: 10 }}
              >
                <div className="contact-icon">
                  <FiMapPin size={20} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Studio</span>
                  <span className="contact-value">{contactInfo.address}</span>
                </div>
              </motion.div>

              <motion.div 
                className="contact-item"
                variants={sectionAnimations.staggerItem}
                whileHover={{ x: 10 }}
              >
                <div className="contact-icon">
                  <FiClock size={20} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Hours</span>
                  <span className="contact-value">{contactInfo.hours}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-container"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionAnimations.staggerContainer}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <motion.div 
                className={`form-group ${focusedField === 'name' ? 'focused' : ''}`}
                variants={sectionAnimations.staggerItem}
              >
                <label htmlFor="name">Name</label>
                <motion.input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Your full name"
                  whileFocus={formAnimations.inputFocus}
                />
              </motion.div>

              <motion.div 
                className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}
                variants={sectionAnimations.staggerItem}
              >
                <label htmlFor="email">Email</label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="your@email.com"
                  whileFocus={formAnimations.inputFocus}
                />
              </motion.div>

              <motion.div 
                className={`form-group ${focusedField === 'phone' ? 'focused' : ''}`}
                variants={sectionAnimations.staggerItem}
              >
                <label htmlFor="phone">Phone</label>
                <motion.input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="+91 8885550123"
                  whileFocus={formAnimations.inputFocus}
                />
              </motion.div>

              <motion.div 
                className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}
                variants={sectionAnimations.staggerItem}
              >
                <label htmlFor="message">Message</label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Tell us about your project..."
                  rows="4"
                  whileFocus={formAnimations.inputFocus}
                />
              </motion.div>

              <motion.button
                type="submit"
                className="submit-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                variants={sectionAnimations.staggerItem}
              >
                <span>Send Message</span>
                <FiSend size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

