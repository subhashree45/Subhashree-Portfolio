import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Marketing Director",
      company: "TechStart Inc.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: "Emma's design work is absolutely phenomenal! She brought our brand vision to life with creativity and professionalism that exceeded all expectations.",
      rating: 5,
      project: "Brand Identity Design"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "CEO",
      company: "Digital Solutions",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: "Working with Emma was a game-changer for our company. Her UI/UX expertise transformed our app into something truly special.",
      rating: 5,
      project: "Mobile App Design"
    },
    {
      id: 3,
      name: "Jessica Thompson",
      role: "Product Manager",
      company: "Creative Agency",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: "Emma's attention to detail and creative vision made our project a huge success. She's incredibly talented and professional.",
      rating: 5,
      project: "Web Platform Design"
    },
    {
      id: 4,
      name: "David Park",
      role: "Startup Founder",
      company: "InnovateLab",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "Emma delivered exceptional work that perfectly captured our brand essence. Her design skills are truly remarkable for a student!",
      rating: 5,
      project: "Brand & Website Design"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={containerRef} className="py-24 px-4 bg-gradient-primary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm border-purple-300 text-white">
            Testimonials
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6">
            Client Love
          </h2>
          <p className="text-lg text-gray-700 dark:text-white max-w-3xl mx-auto">
            What my clients say about working with me and the results we've achieved together.
          </p>
        </motion.div>

        <div className="relative">
          {/* Main Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-4xl mx-auto"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100, rotateY: -15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: 15 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="transform-3d"
              >
                <Card className="bg-white/80 backdrop-blur-sm border-none shadow-2xl overflow-hidden">
                  <CardContent className="p-8 md:p-12">
                    <div className="flex flex-col items-center text-center">
                      {/* Quote Icon */}
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="mb-6"
                      >
                        <Quote className="w-12 h-12 text-purple-400 opacity-50" />
                      </motion.div>

                      {/* Rating */}
                      <div className="flex space-x-1 mb-6">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.1 }}
                          >
                            <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Content */}
                      <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 max-w-3xl">
                        "{testimonials[currentIndex].content}"
                      </blockquote>

                      {/* Author */}
                      <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                        <motion.div
                          whileHover={{ scale: 1.1, rotateY: 10 }}
                          className="relative"
                        >
                          <Avatar className="w-16 h-16 border-4 border-purple-200">
                            <AvatarImage 
                              src={testimonials[currentIndex].avatar} 
                              alt={testimonials[currentIndex].name} 
                            />
                            <AvatarFallback>
                              {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-white"></div>
                        </motion.div>
                        <div className="text-center md:text-left">
                          <h4 className="font-bold text-gray-800 text-lg">
                            {testimonials[currentIndex].name}
                          </h4>
                          <p className="text-gray-600">
                            {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                          </p>
                          <Badge variant="outline" className="mt-2 bg-purple-50 border-purple-200">
                            {testimonials[currentIndex].project}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-purple-600 hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-purple-600 hover:bg-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.div>

          {/* Dots Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center mt-8 space-x-2"
          >
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-purple-500 w-8' 
                    : 'bg-gray-300 hover:bg-purple-300'
                }`}
              />
            ))}
          </motion.div>

          {/* Background Decorations */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full opacity-30"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-30"
          />
        </div>
      </div>
    </section>
  );
}