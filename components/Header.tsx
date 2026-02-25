import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, Sun, Moon } from "lucide-react";

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export function Header({ isDarkMode, toggleTheme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Scroll spy functionality
      const sections = ['hero', 'about', 'skills', 'education', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for header height
      
      let currentSection = 'hero';
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = sectionId;
            break;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    // Set initial active section
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Enhanced navigation handler with better error handling and mobile optimization
  const handleNavClick = (sectionId: string) => {
    // Close mobile menu immediately for better UX
    setIsMenuOpen(false);
    
    // Update active section
    setActiveSection(sectionId);
    
    // Smooth scroll to section with enhanced mobile support
    const element = document.getElementById(sectionId);
    if (element) {
      // Use requestAnimationFrame for smoother animation on mobile
      requestAnimationFrame(() => {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      });
    } else {
      // Fallback: try to scroll using window.scrollTo
      console.warn(`Section ${sectionId} not found, attempting fallback scroll`);
      const sections = document.querySelectorAll('section[id]');
      const targetSection = Array.from(sections).find(section => section.id === sectionId);
      if (targetSection) {
        const offsetTop = (targetSection as HTMLElement).offsetTop - 80; // Account for header height
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavClick('hero')}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" fill="currentColor" />
            </div>
            <span className="text-logo text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Subhashree Mishra
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => handleNavClick(item.id)}
                whileHover={{ scale: 1.1, y: -2 }}
                className={`text-body font-medium transition-all duration-300 relative ${
                  activeSection === item.id
                    ? 'text-purple-600 dark:text-purple-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
                }`}
              >
                {item.name}
                
                {/* Active indicator line */}
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ 
                    scaleX: activeSection === item.id ? 1 : 0,
                    opacity: activeSection === item.id ? 1 : 0
                  }}
                  whileHover={{ scaleX: activeSection === item.id ? 1 : 0.8 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Active indicator dot */}
                <AnimatePresence>
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute -top-2 left-1/2 w-1.5 h-1.5 bg-purple-500 rounded-full"
                      initial={{ scale: 0, x: '-50%' }}
                      animate={{ scale: 1, x: '-50%' }}
                      exit={{ scale: 0, x: '-50%' }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </nav>

          {/* Theme Toggle Button */}
          <div className="hidden md:block">
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-pink-500/25 transition-all duration-300 glow-pink overflow-hidden"
            >
              {/* Background Animation */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: isDarkMode ? 1 : 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
              
              {/* Sun Icon */}
              <motion.div
                className="absolute"
                initial={{ rotate: 0, scale: 1 }}
                animate={{ 
                  rotate: isDarkMode ? -90 : 0,
                  scale: isDarkMode ? 0 : 1,
                  opacity: isDarkMode ? 0 : 1
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <Sun className="w-5 h-5" />
              </motion.div>
              
              {/* Moon Icon */}
              <motion.div
                className="absolute"
                initial={{ rotate: 90, scale: 0 }}
                animate={{ 
                  rotate: isDarkMode ? 0 : 90,
                  scale: isDarkMode ? 1 : 0,
                  opacity: isDarkMode ? 1 : 0
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <Moon className="w-5 h-5" />
              </motion.div>

              {/* Sparkle Animation */}
              <AnimatePresence>
                {isDarkMode && (
                  <>
                    <motion.div
                      className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                      style={{ top: '20%', left: '25%' }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    />
                    <motion.div
                      className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                      style={{ top: '70%', right: '30%' }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                    />
                    <motion.div
                      className="absolute w-0.5 h-0.5 bg-yellow-200 rounded-full"
                      style={{ top: '40%', right: '20%' }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
                    />
                  </>
                )}
              </AnimatePresence>

              {/* Sun Rays Animation */}
              <AnimatePresence>
                {!isDarkMode && (
                  <motion.div
                    className="absolute inset-0"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-0.5 h-2 bg-yellow-300 rounded-full"
                        style={{
                          top: '-2px',
                          left: '50%',
                          transformOrigin: '50% 26px',
                          transform: `rotate(${i * 45}deg) translateX(-50%)`
                        }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: [0, 1, 0] }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          delay: i * 0.1,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white touch-manipulation"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDarkMode ? (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: -90, scale: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Moon className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: 90, scale: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sun className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(!isMenuOpen);
              }}
              className="w-8 h-8 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors touch-manipulation"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative z-50 md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-pink-200 dark:border-gray-700 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-6 space-y-2 max-h-[80vh] overflow-y-auto">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleNavClick(item.id);
                    }}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className={`w-full text-left text-body font-medium transition-all duration-300 py-4 px-4 rounded-xl relative touch-manipulation min-h-[48px] flex items-center ${
                      activeSection === item.id
                        ? 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 shadow-sm'
                        : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 active:bg-purple-100 dark:active:bg-purple-900/40'
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-base font-medium">{item.name}</span>
                      <div className="flex items-center space-x-2">
                        {activeSection === item.id && (
                          <motion.div
                            className="w-2 h-2 bg-purple-500 rounded-full"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.2 }}
                          />
                        )}
                        <motion.div
                          className="w-1 h-1 bg-pink-400 rounded-full"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2,
                          }}
                        />
                      </div>
                    </div>
                    
                    {/* Active border indicator */}
                    {activeSection === item.id && (
                      <motion.div
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 to-purple-500 rounded-r-full"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                ))}
                
                {/* Mobile Menu Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: navItems.length * 0.1 + 0.2 }}
                  className="pt-4 mt-4 border-t border-pink-200/50 dark:border-gray-700/50"
                >
                  <p className="text-center text-caption text-xs text-gray-500 dark:text-gray-400">
                    ✨ Portfolio by Subhashree Mishra
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}