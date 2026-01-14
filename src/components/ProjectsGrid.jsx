import { motion } from 'framer-motion';
import { projects } from '../data/content';
import { sectionAnimations, cardAnimations, imageAnimations } from '../utils/animations';
import { FiArrowUpRight } from 'react-icons/fi';
import './ProjectsGrid.css';

const ProjectsGrid = () => {
  return (
    <section className="projects-grid-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p className="section-subtitle" variants={sectionAnimations.staggerItem}>
            Our Portfolio
          </motion.p>
          <motion.h2 className="section-title" variants={sectionAnimations.staggerItem}>
            Complete Collection
          </motion.h2>
          <motion.div className="accent-line" variants={sectionAnimations.staggerItem}></motion.div>
        </motion.div>

        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionAnimations.staggerContainer}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="grid-project-card"
              variants={sectionAnimations.staggerItem}
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <div className="grid-image-container">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="grid-image"
                  variants={imageAnimations}
                />
                <motion.div className="grid-overlay">
                  <motion.button
                    className="grid-overlay-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiArrowUpRight size={24} />
                  </motion.button>
                </motion.div>
                <div className="grid-category-badge">{project.category}</div>
              </div>
              <div className="grid-content">
                <div className="grid-meta">
                  <span className="grid-location">{project.location}</span>
                  <span className="grid-year">{project.year}</span>
                </div>
                <h3 className="grid-title">{project.title}</h3>
                <p className="grid-description">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="view-all-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            className="btn-secondary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View All Projects
            <span className="btn-arrow">→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsGrid;

