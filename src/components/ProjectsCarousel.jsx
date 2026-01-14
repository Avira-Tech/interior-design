import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';
import { projects } from '../data/content';
import { sectionAnimations, cardAnimations, imageAnimations, overlayAnimations } from '../utils/animations';
import { FiArrowRight, FiPlus } from 'react-icons/fi';
import './ProjectsCarousel.css';

const ProjectsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.activeIndex);
  };

  const goNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const goPrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  return (
    <section id="projects" className="projects-carousel-section">
      <div className="projects-header">
        <motion.div
          className="projects-header-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p className="section-subtitle" variants={sectionAnimations.staggerItem}>
            Featured Work
          </motion.p>
          <motion.h2 className="section-title" variants={sectionAnimations.staggerItem}>
            Our Latest Projects
          </motion.h2>
          <motion.div className="accent-line" variants={sectionAnimations.staggerItem}></motion.div>
        </motion.div>

        <motion.div
          className="projects-navigation"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <button 
            className="nav-btn prev-btn" 
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <span className="nav-btn-line"></span>
            <span className="nav-btn-label">Prev</span>
          </button>
          <button 
            className="nav-btn next-btn" 
            onClick={goNext}
            aria-label="Next slide"
          >
            <span className="nav-btn-label">Next</span>
            <span className="nav-btn-line"></span>
          </button>
        </motion.div>
      </div>

      <div className="projects-swiper-container">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Autoplay, FreeMode]}
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          speed={800}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSlideChange={handleSlideChange}
          breakpoints={{
            480: {
              slidesPerView: 1.2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 1.5,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 2.2,
              spaceBetween: 40,
            },
            1400: {
              slidesPerView: 2.5,
              spaceBetween: 50,
            },
          }}
          className="projects-swiper"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.id} className="project-slide">
              {({ isActive }) => (
                <motion.div
                  className={`project-card ${isActive ? 'active' : ''}`}
                  variants={cardAnimations}
                  initial="rest"
                  whileHover="hover"
                  animate={isActive ? "hover" : "rest"}
                >
                  <div className="project-image-container">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                      variants={imageAnimations}
                    />
                    <motion.div
                      className="project-overlay"
                      variants={overlayAnimations}
                    >
                      <div className="overlay-content">
                        <span className="project-category">{project.category}</span>
                        <h3 className="overlay-title">{project.title}</h3>
                        <p className="overlay-location">{project.location}</p>
                        <motion.button
                          className="overlay-btn"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <FiPlus size={20} />
                          <span>View Project</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  </div>
                  <div className="project-info">
                    <div className="project-meta">
                      <span className="project-location">{project.location}</span>
                      <span className="project-year">{project.year}</span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <motion.div
                      className="project-link"
                      whileHover={{ x: 5 }}
                    >
                      <span>View Details</span>
                      <FiArrowRight size={16} />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-progress">
          {projects.map((_, index) => (
            <motion.div
              key={index}
              className={`progress-dot ${index === activeIndex % projects.length ? 'active' : ''}`}
              initial={{ scale: 0.6, opacity: 0.5 }}
              animate={{ 
                scale: index === activeIndex % projects.length ? 1 : 0.6,
                opacity: index === activeIndex % projects.length ? 1 : 0.4
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;

