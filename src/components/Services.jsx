import { motion } from 'framer-motion';
import { services } from '../data/content';
import { sectionAnimations } from '../utils/animations';
import './Services.css';

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p className="section-subtitle" variants={sectionAnimations.staggerItem}>
            What We Do
          </motion.p>
          <motion.h2 className="section-title" variants={sectionAnimations.staggerItem}>
            Our Services
          </motion.h2>
          <motion.div className="accent-line" variants={sectionAnimations.staggerItem}></motion.div>
          <motion.p className="section-description" variants={sectionAnimations.staggerItem}>
            We offer comprehensive interior design services tailored to bring your vision to life
          </motion.p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: index * 0.1,
                    duration: 0.6
                  }
                }
              }}
              whileHover={{ y: -10 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <motion.div 
                className="service-link"
                whileHover={{ x: 5 }}
              >
                Learn More →
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

