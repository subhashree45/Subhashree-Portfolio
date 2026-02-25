import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Eye, Heart } from "lucide-react";

export function PortfolioSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const portfolioItems = [
    {
      id: 1,
      title: "HireByte",
      category: "UI/UX Design",
      description: "A Modern & ATS-Friendly Resume Building Platform built with Next.js and Firebase , Simplifying the hiring process for recruiters and candidates with a stunning UI and robust features.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb2IlMjBwbGF0Zm9ybSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTUzMTkyODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Next.js", "Web App", "Job Platform"],
      gradient: "from-pink-500 to-rose-500",
      github: "https://github.com/Jeeban-2006/HireByte",
      liveUrl: "https://hirebyte.vercel.app/"
    },
    {
      id: 2,
      title: "Cosmic Watch",
      category: "Frontend Design",
      description: "A full-stack web application that tracks and analyzes Near-Earth Objects (NEOs) using real-time data from NASA's API, providing intelligent risk assessment and personalized alerts for potential asteroid threats.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGNvc21pY3xlbnwxfHx8fDE3NTUzMTkyODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React", "Web App", "Space"],
      gradient: "from-indigo-500 to-purple-600",
      github: "https://github.com/Jeeban-2006/Cosmic_watch",
      liveUrl: "https://cosmicwatch.vercel.app/"
    },
    {
      id: 3,
      title: "DSA Sync",
      category: "UI/UX Design",
      description: "A modern, mobile-first Progressive Web App (PWA) for tracking, comparing, and improving DSA (Data Structures & Algorithms) solving journey with AI-powered insights and collaborative features.",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBsZWFybmluZ3xlbnwxfHx8fDE3NTUzMTkyODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["PWA", "Web App", "DSA"],
      gradient: "from-emerald-500 to-cyan-500",
      github: "https://github.com/Jeeban-2006/DSA-Sync",
      liveUrl: "https://dsa-sync.vercel.app/"
    }
  ];

  return (
    <section ref={containerRef} className="py-14 sm:py-20 lg:py-24 px-4 bg-gradient-primary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm border-purple-300 text-white">
            My Work
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-gray-700 dark:text-white max-w-3xl mx-auto px-2">
            A collection of my favorite projects showcasing creativity, innovation, and attention to detail.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onHoverStart={() => setHoveredItem(item.id)}
              onHoverEnd={() => setHoveredItem(null)}
            >
              <Card className="h-full overflow-hidden bg-white/80 dark:bg-slate-700/70 backdrop-blur-sm border dark:border-purple-400/30 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1, rotateY: 5 }}
                    transition={{ duration: 0.6 }}
                    className="aspect-[4/3] relative"
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Overlay on Hover */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-br from-black/50 to-transparent flex items-center justify-center"
                    >
                      <div className="flex space-x-4">
                        <motion.a
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                          title="View on GitHub"
                        >
                          <Eye className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                          title="View Live Site"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                      </div>
                    </motion.div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className={`bg-gradient-to-r ${item.gradient} text-white border-none`}>
                        {item.category}
                      </Badge>
                    </div>

                    {/* Like Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                    </motion.button>
                  </motion.div>
                </div>

                <CardContent className="p-4 sm:p-6">
                  <motion.div
                    initial={{ y: 10 }}
                    animate={{ y: hoveredItem === item.id ? -5 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-200 text-sm mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-xs bg-gray-50 dark:bg-slate-600 dark:text-white dark:border-white/30 hover:bg-purple-50 dark:hover:bg-purple-700/50 transition-colors"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, rotateZ: 1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 glow-purple"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}