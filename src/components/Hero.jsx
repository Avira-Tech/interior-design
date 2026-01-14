import { motion, useScroll, useTransform } from 'framer-motion';
import { heroAnimations, buttonAnimations } from '../utils/animations';
import { FiArrowDown } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <motion.div 
          className="hero-image-container"
          style={{ y, scale }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80" 
            alt="Luxury Interior Design" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </motion.div>
      </div>

      <motion.div 
        className="hero-content"
        style={{ opacity }}
      >
        <motion.div
          className="hero-text"
          variants={heroAnimations.container}
          initial="hidden"
          animate="show"
        >
          <motion.div className="hero-subtitle" variants={heroAnimations.fadeInUp}>
            <span className="subtitle-line"></span>
            <span>Interior Design Excellence</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={heroAnimations.textReveal}>
            <span className="title-line">Creating</span>
            <span className="title-line title-accent">Timeless</span>
            <span className="title-line">Elegance</span>
          </motion.h1>

          <motion.p className="hero-description" variants={heroAnimations.fadeInUp}>
            Award-winning interior design studio crafting sophisticated spaces 
            that inspire and elevate your lifestyle.
          </motion.p>

          <motion.div className="hero-cta" variants={heroAnimations.fadeInUp}>
            <motion.button
              className="btn-primary"
              onClick={scrollToProjects}
              variants={buttonAnimations}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              Explore Projects
              <motion.span
                className="btn-arrow"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                →
              </motion.span>
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.div
            className="scroll-line"
            animate={{ height: [0, 60, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          ></motion.div>
          <span className="scroll-text">Scroll</span>
        </motion.div>
      </motion.div>

      <motion.div 
        className="hero-accent-elements"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <div className="accent-corner accent-top-left"></div>
        <div className="accent-corner accent-top-right"></div>
        <div className="accent-corner accent-bottom-left"></div>
        <div className="accent-corner accent-bottom-right"></div>
      </motion.div>
    </section>
  );
};

export default Hero;

