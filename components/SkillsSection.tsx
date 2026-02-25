import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Palette, Code, Brush, Zap, Layers, Sparkles, Heart, Star } from "lucide-react";

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);

  const skillCategories = [
    {
      title: "Programming Skills",
      icon: Palette,
      color: "from-pink-500 to-rose-500",
      skills: [
        { name: "Java", level: 85, description: "Object-oriented programming & backend development" },
        { name: "Python", level: 70, description: "Scripting, automation & data handling" },
        { name: "C", level: 75, description: "Low-level programming & system design" },
        { name: "C++", level: 60, description: "Object-oriented & performance-critical coding" }
      ]
    },
    {
      title: "Frameworks",
      icon: Code,
      color: "from-purple-500 to-indigo-500",
      skills: [
        { name: "HTML/CSS", level: 85, description: "Frontend web development" },
        { name: "JavaScript", level: 75, description: "Interactive web applications" },
        { name: "React", level: 70, description: "Modern UI development" },
        { name: "Tailwind CSS", level: 90, description: "Styling and UI design" }
      ]
    },
    {
      title: "ML Frameworks",
      icon: Sparkles,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "pandas", level: 95, description: "Data manipulation and analysis" },
        { name: "NumPy", level: 88, description: "Numerical operations and array manipulation" },
        { name: "Scikit-learn", level: 75, description: "Machine learning algorithms and tools" },
        { name: "matplotlib", level: 80, description: "Data visualization" }
      ]
    },
    {
      title: "Soft Skills",
      icon: Heart,
      color: "from-emerald-500 to-teal-500",
      skills: [
        { name: "Communication", level: 92, description: "Clear project discussions" },
        { name: "Problem Solving", level: 90, description: "Creative solution finding" },
        { name: "Team Collaboration", level: 88, description: "Working with diverse teams" },
        { name: "Time Management", level: 85, description: "Meeting deadlines efficiently" }
      ]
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
          <Badge variant="outline" className="text-caption mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm border-purple-300 text-white">
            Skills & Expertise
          </Badge>

          {/* Updated heading with proper typography and line-height */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent leading-tight pb-2 mb-4 sm:mb-6"
            style={{
              lineHeight: '1.3', // Generous line-height to ensure descenders are visible
              paddingBottom: '0.1em', // Extra padding to prevent any clipping
              letterSpacing: '-0.015em' // Optimal spacing for readability
            }}
          >
            What I Bring to the Table
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-body-large text-lg text-gray-600 dark:text-white max-w-3xl mx-auto"
          >
            A diverse set of skills combining creativity with technical expertise to deliver exceptional results.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              <Card className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border dark:border-purple-500/20 shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-5 sm:p-6 lg:p-8">
                  {/* Category Header */}
                  <div className="flex items-center space-x-4 mb-8">
                    <motion.div
                      whileHover={{ scale: 1.1, rotateY: 15 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center shadow-lg`}
                    >
                      <category.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-subheading text-xl text-gray-900 dark:text-white">{category.title}</h3>
                      <div className="flex items-center space-x-1 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                        onHoverStart={() => setHoveredSkill(categoryIndex * 100 + skillIndex)}
                        onHoverEnd={() => setHoveredSkill(null)}
                        className="group/skill"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Sparkles className="w-3 h-3 text-purple-400" />
                            <span className="text-body font-medium text-gray-900 dark:text-white group-hover/skill:text-purple-600 dark:group-hover/skill:text-purple-400 transition-colors">
                              {skill.name}
                            </span>
                          </div>
                          <span className="text-caption text-sm text-gray-600 dark:text-white">{skill.level}%</span>
                        </div>

                        {/* Custom Progress Bar */}
                        <div className="relative">
                          <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                              initial={{ width: 0 }}
                              animate={isInView ? { width: `${skill.level}%` } : {}}
                              transition={{ duration: 1.5, delay: (categoryIndex * 0.2) + (skillIndex * 0.2) }}
                            >
                              {/* Animated shine effect */}
                              <motion.div
                                className="absolute top-0 left-0 h-full w-4 bg-white/30 rounded-full"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: (categoryIndex * 0.2) + (skillIndex * 0.2) + 1.5,
                                  repeatDelay: 3
                                }}
                              />
                            </motion.div>
                          </div>
                        </div>

                        {/* Skill Description (appears on hover) */}
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{
                            opacity: hoveredSkill === (categoryIndex * 100 + skillIndex) ? 1 : 0,
                            height: hoveredSkill === (categoryIndex * 100 + skillIndex) ? 'auto' : 0
                          }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="text-body-small text-sm text-gray-600 dark:text-white mt-2 italic">
                            {skill.description}
                          </p>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Category Footer */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: (categoryIndex * 0.2) + 0.8 }}
                    className="mt-8 pt-6 border-t border-gray-200/50 dark:border-slate-600/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-caption text-sm text-gray-500 dark:text-white">Proficiency Level</span>
                      <div className="flex items-center space-x-1">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-caption text-sm text-gray-700 dark:text-white">Advanced</span>
                      </div>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Overall Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {[
            { label: "Years Learning", value: "3+", icon: Layers, color: "from-pink-500 to-rose-500" },
            { label: "Tools Mastered", value: "15+", icon: Brush, color: "from-purple-500 to-indigo-500" },
            { label: "Projects Built", value: "10+", icon: Sparkles, color: "from-blue-500 to-cyan-500" },
            { label: "Satisfaction Rate", value: "100%", icon: Heart, color: "from-emerald-500 to-teal-500" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="text-center p-4 sm:p-6 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl border border-white/50 dark:border-purple-500/20"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </motion.div>
              <div className={`text-heading text-2xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </div>
              <div className="text-caption text-sm text-gray-700 dark:text-white">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}