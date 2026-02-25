import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { GraduationCap, Award, BookOpen, Calendar, MapPin } from "lucide-react";

export function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const education = [
    {
      id: 1,
      degree: "High School",
      major: "Science & Arts",
      school: "KC Public School",
      location: "Odisha, India",
      period: "Completed",
      gpa: "Distinction",
      status: "Completed",
      description: "Built a strong foundational education with a focus on science and arts, developing early creative skills alongside academic excellence.",
      achievements: [
        "Top Academic Performer",
        "Active in Cultural & Creative Events",
        "Consistently Excellent Results"
      ],
      courses: [
        "Science",
        "Mathematics",
        "English Literature",
        "Social Studies"
      ],
      color: "from-pink-500 to-rose-500"
    },
    {
      id: 2,
      degree: "Bachelor of Technology",
      major: "Computer Science and Engineering",
      school: "ITER , SOA University",
      location: "Bhubaneswar, Odisha, India",
      period: "2023 - Present",
      gpa: "8.5/10.0",
      status: "Current",
      description: "Pursuing a degree with a focus on user experience design, visual communication, and digital storytelling — blending technology with creative expression.",
      achievements: [
        "Academic Excellence in Core Programming Subjects",
        "Active Participant in Hackathons & Coding Competitions",
        "Member of University Tech & Innovation Club"
      ],
      courses: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Machine Learning",
        "Database Management Systems",
        "Computer Networks"
      ],
      color: "from-purple-500 to-indigo-500"
    }
  ];


  return (
    <section ref={containerRef} className="py-14 sm:py-20 lg:py-24 px-4 bg-gradient-primary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm border-purple-300 text-white">
            Education
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            Academic Journey
          </h2>
          <p className="text-base sm:text-lg text-gray-700 dark:text-white max-w-3xl mx-auto px-2">
            Building a strong foundation in design through formal education and continuous learning.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-300 via-purple-300 to-blue-300 transform md:-translate-x-0.5"></div>

          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.3 }}
                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
              >
                {/* Timeline Dot */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r ${edu.color} flex items-center justify-center shadow-lg z-10`}
                >
                  <GraduationCap className="w-4 h-4 text-white" />
                </motion.div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto ml-14 md:ml-0' : 'md:ml-auto ml-14 md:mr-0'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, rotateY: index % 2 === 0 ? 2 : -2 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm border dark:border-purple-500/30 shadow-xl overflow-hidden">
                      <CardContent className="p-4 sm:p-6 lg:p-8">
                        {/* Status Badge */}
                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            className={`bg-gradient-to-r ${edu.color} text-white border-none`}
                          >
                            {edu.status}
                          </Badge>
                          <div className="flex items-center space-x-1 text-sm text-gray-700 dark:text-white font-medium">
                            <Calendar className="w-4 h-4 text-gray-700 dark:text-white" />
                            <span>{edu.period}</span>
                          </div>
                        </div>

                        {/* School Info */}
                        <div className="mb-4">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{edu.degree}</h3>
                          <p className="text-gray-700 dark:text-white font-medium mb-2">{edu.major}</p>
                          <div className="flex items-center space-x-2 text-sm text-gray-700 dark:text-white font-medium">
                            <BookOpen className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                            <span>{edu.school}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm mt-1 text-gray-700 dark:text-white font-medium">
                            <MapPin className="w-4 h-4 text-pink-500 dark:text-pink-400" />
                            <span>{edu.location}</span>
                          </div>
                        </div>

                        {/* GPA */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between bg-gray-50 dark:bg-slate-700/60 rounded-lg p-3">
                            <span className="text-sm text-gray-700 dark:text-white">Current GPA</span>
                            <span className={`font-bold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                              {edu.gpa}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mb-6">
                          {edu.description}
                        </p>

                        {/* Achievements */}
                        <div className="mb-6">
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                            <Award className="w-4 h-4 mr-2 text-yellow-500" />
                            Achievements
                          </h4>
                          <div className="space-y-2">
                            {edu.achievements.map((achievement, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: (index * 0.3) + (i * 0.1) }}
                                className="flex items-center space-x-2"
                              >
                                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                                <span className="text-sm text-gray-700 dark:text-white">{achievement}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Key Courses */}
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3">Key Courses</h4>
                          <div className="flex flex-wrap gap-2">
                            {edu.courses.map((course, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.4, delay: (index * 0.3) + (i * 0.05) }}
                              >
                                <Badge
                                  variant="outline"
                                  className="text-xs bg-white/50 dark:bg-slate-600 dark:text-white dark:border-white/30 hover:bg-purple-50 transition-colors"
                                >
                                  {course}
                                </Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}