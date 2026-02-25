import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Button } from "./ui/button";
import { Sparkles, Heart, Star, ExternalLink } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const scaleTransform = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  // Device detection - must be at top level
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Mouse/Touch interaction - always declare hooks
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 30, damping: 20 });

  // Transform hooks - always declare them
  const mouseTransformX = useTransform(smoothMouseX, [-50, 50], [-5, 5]);
  const mouseTransformY = useTransform(smoothMouseY, [-50, 50], [-5, 5]);

  // Animated roles state
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const roles = [
    "Web Developer",
    "Frontend Developer",
    "ML Engineer",
    "Tech Enthusiast"
  ];

  // Device detection
  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Mouse/Touch move handler with device optimization
  useEffect(() => {
    const handleInteraction = (e: MouseEvent | TouchEvent) => {
      if (!containerRef.current || isMobile) return;

      let clientX: number, clientY: number;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      } else {
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((clientX - centerX) / 50);
      mouseY.set((clientY - centerY) / 50);
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleInteraction);
      window.addEventListener('touchmove', handleInteraction);
    }

    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('touchmove', handleInteraction);
    };
  }, [mouseX, mouseY, isMobile]);

  // Cycle through roles
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  // Enhanced navigation function using getBoundingClientRect and window.scrollTo
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const rect = projectsSection.getBoundingClientRect();
      const offsetTop = rect.top + window.pageYOffset;
      const navbarHeight = 80; // Height of the fixed navbar

      window.scrollTo({
        top: offsetTop - navbarHeight,
        behavior: 'smooth'
      });
    }
  };

  // Open LinkedIn profile
  const openLinkedIn = () => {
    window.open('https://www.linkedin.com/in/subhashree-mishra-421106283/', '_blank', 'noopener,noreferrer');
  };

  // Optimized particle systems with device-specific counts
  const particleCount = isMobile ? 6 : isTablet ? 8 : 12;
  const shapeCount = isMobile ? 2 : isTablet ? 3 : 4;

  const floatingParticles = Array.from({ length: particleCount }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 4,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * (isMobile ? 8 : 12) + (isMobile ? 4 : 6),
  }));

  const geometricShapes = Array.from({ length: shapeCount }, (_, i) => ({
    id: i,
    delay: i * 1.5,
    x: 15 + (i * 20) % 70,
    y: 20 + (i * 25) % 60,
    size: (Math.random() * (isMobile ? 16 : 24)) + (isMobile ? 12 : 16),
  }));

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-primary"
      role="banner"
      aria-label="Hero Section"
    >
      {/* Optimized Animated Background */}
      <motion.div
        style={{
          y: isMobile ? 0 : parallaxY,
          scale: isMobile ? 1 : scaleTransform
        }}
        className="absolute inset-0 animate-gradient-mesh"
      >
        {/* Simplified Light Beams - Desktop only for performance */}
        {!isMobile && (
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={`beam-${i}`}
                className="absolute bg-gradient-to-r from-transparent via-pink-300/30 to-transparent"
                style={{
                  width: '1px',
                  height: '150%',
                  left: `${20 + i * 30}%`,
                  top: '-25%',
                }}
                animate={{
                  rotate: [0, 360],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 15 + i * 5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 3,
                }}
              />
            ))}
          </div>
        )}

        {/* Optimized Floating Particles */}
        {floatingParticles.map((particle) => (
          <motion.div
            key={`particle-${particle.id}`}
            className="absolute opacity-60"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, isMobile ? -15 : -30, 0],
              x: [0, isMobile ? 8 : 15, 0],
              rotate: [0, 360],
              scale: [1, isMobile ? 1.1 : 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
          >
            <div
              className="rounded-full bg-gradient-to-r from-pink-300 to-purple-300 blur-sm"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
              }}
            />
          </motion.div>
        ))}

        {/* Simplified 3D Objects with responsive mouse response */}
        {geometricShapes.map((shape, index) => (
          <motion.div
            key={`shape-${shape.id}`}
            className="absolute transform-3d"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              // Use the pre-declared transforms conditionally
              x: isMobile ? 0 : mouseTransformX,
              y: isMobile ? 0 : mouseTransformY,
            }}
            whileHover={!isMobile ? { scale: 1.2, rotateY: 20 } : {}}
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
            }}
            transition={{
              duration: isMobile ? 8 + index * 2 : 12 + index * 3,
              repeat: Infinity,
              ease: "linear",
              delay: shape.delay,
            }}
          >
            {index === 0 && (
              <div
                className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-lg glow-pink opacity-70"
                style={{
                  width: `${shape.size}px`,
                  height: `${shape.size}px`,
                }}
              />
            )}
            {index === 1 && (
              <Heart
                className="text-purple-400 drop-shadow-lg glow-purple opacity-70"
                style={{ width: `${shape.size}px`, height: `${shape.size}px` }}
                fill="currentColor"
              />
            )}
            {index === 2 && !isMobile && (
              <Star
                className="text-pink-400 drop-shadow-lg opacity-70"
                style={{ width: `${shape.size}px`, height: `${shape.size}px` }}
                fill="currentColor"
              />
            )}
            {index === 3 && !isMobile && (
              <div
                className="bg-gradient-to-br from-cyan-300 to-blue-500 rounded-full glow-purple opacity-70"
                style={{
                  width: `${shape.size}px`,
                  height: `${shape.size}px`,
                }}
              />
            )}
          </motion.div>
        ))}

        {/* Constellation Lines - Desktop only */}
        {!isMobile && (
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#ec4899', stopOpacity: 0.4 }} />
                <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.2 }} />
              </linearGradient>
            </defs>
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.line
                key={`line-${i}`}
                x1={`${(i * 20) % 100}%`}
                y1={`${(i * 25) % 100}%`}
                x2={`${((i + 2) * 30) % 100}%`}
                y2={`${((i + 3) * 35) % 100}%`}
                stroke="url(#lineGradient)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.4, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: i * 1.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>
        )}
      </motion.div>

      {/* Main Content with Responsive Layout */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-6 sm:mb-8 lg:mb-10"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-pink-500 mx-auto mb-4" />
            </motion.div>

            {/* Responsive greeting and name */}
            <div className="mb-4 sm:mb-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-body-large text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-white mb-2"
              >
                Hi I'm
              </motion.p>
              <motion.h1
                className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent leading-tight"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundSize: '200% 200%',
                }}
              >
                Subhashree Mishra
              </motion.h1>
            </div>

            {/* Responsive Animated Role Text */}
            <div className="h-12 sm:h-16 flex items-center justify-center mb-2 sm:mb-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentRoleIndex}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.4, 0.0, 0.2, 1]
                  }}
                  className="text-hero text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-700 dark:text-slate-200"
                >
                  {roles[currentRoleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              className="text-body-large text-sm sm:text-base md:text-lg text-gray-600 dark:text-white max-w-xs sm:max-w-md md:max-w-2xl mx-auto px-4"
              animate={{
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Crafting digital experiences with passion, creativity, and a touch of magic ✨
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Enhanced Responsive Buttons Container */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <motion.div
                whileHover={{
                  scale: isMobile ? 1.02 : 1.05,
                  rotateZ: isMobile ? 0 : 1,
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  onClick={scrollToProjects}
                  className="text-button bg-gradient-secondary text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group w-full sm:w-auto min-w-[200px] touch-manipulation cursor-pointer select-none"
                  aria-label="View my portfolio projects"
                  type="button"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 4,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    View My Work
                    <motion.span
                      animate={{
                        x: [0, 3, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      →
                    </motion.span>
                  </span>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{
                  scale: isMobile ? 1.02 : 1.05,
                  rotateZ: isMobile ? 0 : -1,
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="outline"
                  onClick={openLinkedIn}
                  className="text-button bg-white/10 backdrop-blur-sm border-2 border-purple-300 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto min-w-[200px] touch-manipulation cursor-pointer select-none"
                  aria-label="Connect with me on LinkedIn"
                  type="button"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Connect</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </motion.div>
            </div>

            {/* Responsive Skills Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex justify-center flex-wrap gap-2 sm:gap-4 text-caption text-xs sm:text-sm text-gray-500 dark:text-slate-400 max-w-xs sm:max-w-md md:max-w-2xl mx-auto px-4"
            >
              {["UI/UX Design", "Frontend Development", "ML Engineering", "Tech Innovation"].map((skill, index) => (
                <motion.span
                  key={skill}
                  whileHover={!isMobile ? {
                    scale: 1.1,
                    y: -3,
                  } : {}}
                  animate={{
                    y: [0, -1, 0],
                  }}
                  transition={{
                    y: { duration: 2, repeat: Infinity, delay: index * 0.3 },
                  }}
                  className="transition-all cursor-default hover:text-purple-500 px-2 py-1 rounded-full bg-white/20 dark:bg-slate-800/20 backdrop-blur-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            {/* Responsive Role Indicator Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="flex justify-center space-x-2 mt-4 sm:mt-6"
            >
              {roles.map((_, index) => (
                <motion.button
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 touch-manipulation ${index === currentRoleIndex
                    ? 'bg-purple-500 w-6 sm:w-8 shadow-lg'
                    : 'bg-gray-300 dark:bg-slate-600 w-2'
                    }`}
                  whileHover={!isMobile ? { scale: 1.2 } : {}}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentRoleIndex(index)}
                  animate={index === currentRoleIndex ? {
                    boxShadow: [
                      "0 0 5px rgba(139, 92, 246, 0.3)",
                      "0 0 15px rgba(139, 92, 246, 0.6)",
                      "0 0 5px rgba(139, 92, 246, 0.3)",
                    ],
                  } : {}}
                  transition={{
                    boxShadow: { duration: 2, repeat: Infinity },
                  }}
                  aria-label={`Switch to ${roles[index]} role`}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}