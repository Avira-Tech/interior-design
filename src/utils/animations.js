// Animation Variants for Luxury Interior Design Portfolio
// Reusable Framer Motion animation configurations

// Page Transition Variants
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

// Hero Section Animations
export const heroAnimations = {
  container: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  },
  
  fadeInUp: {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  fadeIn: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  scaleIn: {
    hidden: { opacity: 0, scale: 1.1 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  textReveal: {
    hidden: { y: "100%" },
    show: {
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }
};

// Section Scroll Animations
export const sectionAnimations = {
  fadeInUp: {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  fadeInLeft: {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  fadeInRight: {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  },
  
  staggerItem: {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }
};

// Card Hover Animations
export const cardAnimations = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)"
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

export const imageAnimations = {
  rest: {
    scale: 1
  },
  hover: {
    scale: 1.1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

export const overlayAnimations = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Button Animation Variants
export const buttonAnimations = {
  initial: {
    scale: 1
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  tap: {
    scale: 0.98
  }
};

// Magnetic Button Effect
export const magneticVariants = {
  rest: {
    x: 0,
    y: 0,
    scale: 1
  },
  hover: {
    x: 0,
    y: 0,
    scale: 1.1,
    boxShadow: "0 0 40px rgba(201, 169, 110, 0.4)",
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Text Animation Variants
export const textAnimations = {
  wordReveal: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  },
  
  charReveal: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }
};

// Floating Animation
export const floatAnimation = {
  float: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  },
  floatReverse: {
    y: [0, 10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Scroll Progress Indicator
export const scrollProgress = {
  initial: {
    scaleX: 0
  },
  animate: {
    scaleX: 1,
    transition: {
      duration: 0.5
    }
  }
};

// Modal/Popup Animations
export const modalAnimations = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: {
      duration: 0.3
    }
  }
};

// Navigation Animations
export const navAnimations = {
  hidden: {
    y: -100,
    opacity: 0
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Decorative Line Animation
export const lineAnimations = {
  hidden: {
    scaleX: 0
  },
  visible: {
    scaleX: 1,
    transformOrigin: "left",
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Image Parallax Variants
export const parallaxVariants = {
  initial: {
    y: 0
  },
  animate: {
    y: -50,
    transition: {
      duration: 1.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Counter Animation
export const counterVariants = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Contact Form Animations
export const formAnimations = {
  inputRest: {
    borderColor: "#E5E5E5"
  },
  inputFocus: {
    borderColor: "#C9A96E",
    boxShadow: "0 0 20px rgba(201, 169, 110, 0.2)",
    transition: {
      duration: 0.3
    }
  }
};

// Cursor Follower
export const cursorVariants = {
  default: {
    scale: 1,
    opacity: 1
  },
  hover: {
    scale: 2,
    opacity: 0.5,
    transition: {
      duration: 0.3
    }
  }
};

// Export easing presets
export const easing = {
  smooth: [0.25, 0.46, 0.45, 0.94],
  bounce: [0.68, -0.55, 0.265, 1.55],
  elastic: [0.68, -0.55, 0.265, 1.55]
};

// Transition configuration helper
export const transitionConfig = {
  duration: {
    fast: 0.2,
    base: 0.4,
    slow: 0.6,
    verySlow: 0.8
  },
  ease: {
    smooth: [0.25, 0.46, 0.45, 0.94],
    easeInOut: "easeInOut",
    easeOut: "easeOut",
    easeIn: "easeIn"
  }
};

