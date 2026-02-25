import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Download, MapPin, Calendar, Mail } from "lucide-react";

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.9]);

  return (
    <section ref={containerRef} className="py-14 sm:py-20 lg:py-24 px-4 bg-gradient-primary">
      <motion.div
        style={{ opacity, scale }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge variant="outline" className="mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm border-purple-300 text-caption text-white">
              About Me
            </Badge>
            <h2 className="text-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
              Get to Know Me
            </h2>
            <p className="text-body-large text-base sm:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed px-2">
              I'm a passionate college student with a love for creating beautiful, functional designs that tell stories and solve problems.
              Every project is an opportunity to push creative boundaries and craft something extraordinary.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              {/* Background decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-30 blur-lg"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-r from-blue-300 to-cyan-300 rounded-full opacity-20 blur-xl"
              />

              {/* Main photo container */}
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-3xl shadow-2xl aspect-[3/4] w-full max-w-sm mx-auto lg:max-w-full"
              >
                <ImageWithFallback
                  src="/subhashree.jpg"
                  alt="Subhashree - College Student Designer"
                  className="w-full h-full object-cover object-[center_15%] absolute inset-0"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-pink-900/10" />

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute bottom-6 left-6 right-6"
                >
                  <Card className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-sm border border-purple-400/30 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-subheading font-semibold text-gray-900 dark:text-white">Available for Projects</h3>
                          <p className="text-body-small text-sm text-gray-600 dark:text-white">Let's create something amazing!</p>
                        </div>
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <Card className="bg-white/85 dark:bg-slate-800/85 backdrop-blur-sm border dark:border-purple-500/30 shadow-xl">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <h3 className="text-heading text-xl sm:text-2xl text-gray-900 dark:text-white mb-4 sm:mb-6">About Subhashree</h3>
                <div className="space-y-6">
                  <p className="text-body text-gray-700 dark:text-white leading-relaxed">
                    I’m a frontend developer passionate about building responsive, user-focused web applications that deliver real impact. With a strong eye for detail and a problem-solving mindset, I specialize in crafting clean, scalable interfaces using modern technologies while ensuring seamless user experiences.
                  </p>
                  <p className="text-body text-gray-700 dark:text-white leading-relaxed">
                    Beyond coding, I actively explore new web technologies, experiment with innovative UI patterns, and work on personal projects that challenge me to grow as a developer and think beyond conventional boundaries.
                    Always learning. Always building.
                  </p>

                  {/* Quick Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-pink-500/20 rounded-lg flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-pink-400" />
                      </div>
                      <div>
                        <p className="text-caption text-sm text-gray-500 dark:text-slate-200">Location</p>
                        <p className="text-body text-gray-900 dark:text-white font-medium">Bhubaneswar, Odisha</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-caption text-sm text-gray-500 dark:text-slate-200">Availability</p>
                        <p className="text-body text-gray-900 dark:text-white font-medium">Open to Work</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-8 h-8 flex-shrink-0 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <Mail className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-caption text-sm text-gray-500 dark:text-slate-200">Email</p>
                        <p className="text-body text-gray-900 dark:text-white font-medium text-sm break-all">subhashreemishrs45@gmail.com</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Download className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-caption text-sm text-gray-500 dark:text-slate-200">Resume</p>
                        <motion.a
                          href="/Subhashree_Mishra (1).pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="text-body font-medium text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300 transition-colors inline-block"
                        >
                          View My Resume
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fun Facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 gap-3 sm:gap-4"
            >
              {[
                { number: "10+", label: "Projects", color: "from-pink-500 to-rose-500" },
                { number: "20+", label: "Happy Clients", color: "from-purple-500 to-indigo-500" },
                { number: "3+", label: "Years Experience", color: "from-blue-500 to-cyan-500" },
                { number: "100%", label: "Passion", color: "from-emerald-500 to-teal-500" }
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="text-center p-3 sm:p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-purple-400/30"
                >
                  <div className={`text-heading text-xl sm:text-2xl bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-1`}>
                    {item.number}
                  </div>
                  <div className="text-caption text-xs text-gray-700 dark:text-white">{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}