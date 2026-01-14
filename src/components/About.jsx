
// import { useRef, useEffect, useState } from 'react';
// import { motion, useInView, useScroll, useTransform } from 'framer-motion';
// import { aboutData, stats } from '../data/content';
// import { sectionAnimations, floatAnimation } from '../utils/animations';
// import './About.css';

// const About = () => {
//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const isInView = useInView(containerRef, { once: true, margin: "-100px" });
//   const { scrollYProgress } = useScroll({
//     target: imageRef,
//     offset: ["start end", "end start"]
//   });
  
//   const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
//   const [isHovered, setIsHovered] = useState(false);

//   const paragraphs = aboutData.description.split('\n\n');

//   return (
//     <section id="about" className="about-section" ref={containerRef}>
//       <div className="container">
//         <div className="about-layout">
//           <motion.div 
//             className="about-image-container"
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//           >
//             <motion.div 
//               className="about-image-wrapper"
//               style={{ y }}
//               ref={imageRef}
//               onMouseEnter={() => setIsHovered(true)}
//               onMouseLeave={() => setIsHovered(false)}
//               animate={isHovered ? "hover" : "rest"}
//               variants={floatAnimation}
//             >
//               <motion.img
//                 src={aboutData.image}
//                 alt="About Our Studio"
//                 className="about-image about-photo"
//                 variants={sectionAnimations.fadeInUp}
//               />
//             </motion.div>
            
//             <motion.div 
//               className="about-decorative"
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.3 }}
//             >
//               <div className="decorative-line"></div>
//               <div className="decorative-circle"></div>
//             </motion.div>
//           </motion.div>

//           <motion.div 
//             className="about-content"
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             variants={sectionAnimations.staggerContainer}
//           >
//             <motion.p className="section-subtitle" variants={sectionAnimations.staggerItem}>
//               {aboutData.subtitle}
//             </motion.p>
//             <motion.h2 className="section-title" variants={sectionAnimations.staggerItem}>
//               {aboutData.title}
//             </motion.h2>
//             <motion.p className="degree-designation" variants={sectionAnimations.staggerItem}>
//               Architect Designer (B.Arch)
//             </motion.p>
//             <motion.div className="accent-line" variants={sectionAnimations.staggerItem}></motion.div>
            
//             <div className="about-description">
//               {paragraphs.map((paragraph, index) => (
//                 <motion.p 
//                   key={index}
//                   className="about-text"
//                   variants={sectionAnimations.staggerItem}
//                 >
//                   {paragraph}
//                 </motion.p>
//               ))}
//             </div>

//             <motion.div 
//               className="about-stats"
//               variants={sectionAnimations.staggerContainer}
//             >
//               {stats.map((stat, index) => (
//                 <motion.div 
//                   key={index}
//                   className="stat-item"
//                   variants={sectionAnimations.staggerItem}
//                 >
//                   <span className="stat-value">{stat.value}</span>
//                   <span className="stat-label">{stat.label}</span>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { aboutData, stats } from '../data/content';
import { sectionAnimations } from '../utils/animations';
import './About.css';

const About = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Scroll Parallax Effect
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Reveal Animation Variants
  const revealVariants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: { 
      clipPath: "inset(0 0% 0 0)",
      transition: { duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.2 }
    }
  };

  const imageScaleVariants = {
    rest: { scale: 1.1 }, // Slightly larger to start so zoom doesn't show edges
    hover: { scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const paragraphs = aboutData.description.split('\n\n');

  return (
    <section id="about" className="about-section" ref={containerRef}>
      <div className="container">
        <div className="about-layout">
          
          {/* IMAGE SIDE */}
          <motion.div 
            className="about-image-container"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div 
              className="reveal-mask"
              variants={revealVariants}
            >
              <motion.div 
                className="about-image-wrapper"
                style={{ y }}
                ref={imageRef}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <motion.img
                  src={aboutData.image}
                  alt="Architecture Studio"
                  className="about-photo"
                  initial="rest"
                  animate={isHovered ? "hover" : "rest"}
                  variants={imageScaleVariants}
                />
                <div className={`image-overlay ${isHovered ? 'hide' : ''}`} />
              </motion.div>
            </motion.div>

            {/* Floating Experience Badge */}
            <motion.div 
              className="experience-badge"
              initial={{ scale: 0, opacity: 0, rotate: -15 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: 1 }}
            >
              <span className="experience-number">12+</span>
              <span className="experience-label">Years of<br/>Excellence</span>
            </motion.div>
            
            <div className="about-decorative">
              <div className="decorative-line"></div>
              <div className="decorative-circle"></div>
            </div>
          </motion.div>

          {/* CONTENT SIDE */}
          <motion.div 
            className="about-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionAnimations.staggerContainer}
          >
            <motion.p className="section-subtitle" variants={sectionAnimations.staggerItem}>
              {aboutData.subtitle}
            </motion.p>
            <motion.h2 className="section-title" variants={sectionAnimations.staggerItem}>
              {aboutData.title}
            </motion.h2>
            <motion.p className="degree-designation" variants={sectionAnimations.staggerItem}>
              Architect Designer (B.Arch)
            </motion.p>
            <motion.div className="accent-line" variants={sectionAnimations.staggerItem}></motion.div>
            
            <div className="about-description">
              {paragraphs.map((paragraph, index) => (
                <motion.p 
                  key={index}
                  className="about-text"
                  variants={sectionAnimations.staggerItem}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div className="about-stats" variants={sectionAnimations.staggerContainer}>
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="stat-item"
                  variants={sectionAnimations.staggerItem}
                  whileHover={{ y: -5, backgroundColor: "var(--color-accent)" }}
                >
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;