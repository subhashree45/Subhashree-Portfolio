import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Mail, MapPin, Send, Heart, Sparkles } from "lucide-react";

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject || 'Portfolio Contact');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:subhashreemishrs45@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    alert('Opening your email client... Please send the email from there!');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "subhashreemishrs45@gmail.com",
      href: "mailto:subhashreemishrs45@gmail.com",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bhubaneswar , Odisha",
      href: "#",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <section ref={containerRef} className="py-14 sm:py-20 lg:py-24 px-4 bg-gradient-primary relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.2, 0.1, 0.2]
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-r from-blue-300 to-cyan-300 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm border-purple-300 text-white">
            Get In Touch
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            Let's Create Together
          </h2>
          <p className="text-base sm:text-lg text-gray-700 dark:text-white max-w-3xl mx-auto px-2">
            Ready to bring your creative vision to life? Let's discuss your project and create something amazing together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border dark:border-purple-500/30 shadow-2xl overflow-hidden">
              <CardContent className="p-5 sm:p-6 lg:p-8">
                <div className="flex items-center space-x-2 mb-6">
                  <Sparkles className="w-6 h-6 text-pink-500" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Send a Message</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-800 dark:text-slate-200">Name</Label>
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        className={`relative ${focusedField === 'name' ? 'glow-pink' : ''}`}
                      >
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className="bg-white/50 dark:bg-slate-700/50 dark:text-white dark:placeholder-slate-400 border-pink-200 dark:border-pink-500/30 focus:border-pink-400 transition-all duration-300"
                          placeholder="Your name"
                        />
                      </motion.div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-800 dark:text-slate-200">Email</Label>
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        className={`relative ${focusedField === 'email' ? 'glow-purple' : ''}`}
                      >
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="bg-white/50 dark:bg-slate-700/50 dark:text-white dark:placeholder-slate-400 border-purple-200 dark:border-purple-500/30 focus:border-purple-400 transition-all duration-300"
                          placeholder="your.email@example.com"
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-gray-800 dark:text-slate-200">Subject</Label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      className={`relative ${focusedField === 'subject' ? 'glow-blue' : ''}`}
                    >
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        className="bg-white/50 dark:bg-slate-700/50 dark:text-white dark:placeholder-slate-400 border-blue-200 dark:border-blue-500/30 focus:border-blue-400 transition-all duration-300"
                        placeholder="What's this about?"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-800 dark:text-slate-200">Message</Label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      className={`relative ${focusedField === 'message' ? 'glow-pink' : ''}`}
                    >
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        className="bg-white/50 dark:bg-slate-700/50 dark:text-white dark:placeholder-slate-400 border-pink-200 dark:border-pink-500/30 focus:border-pink-400 transition-all duration-300 min-h-[120px]"
                        placeholder="Tell me about your project..."
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 text-lg rounded-xl glow-pink transition-all duration-300"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                      <Heart className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Let's Connect!</h3>
              <p className="text-gray-700 dark:text-white leading-relaxed mb-8">
                I'm always excited to collaborate on new projects and bring creative ideas to life.
                Whether you have a question, or just want to say hello, I'd love to hear from you!
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="block"
                >
                  <Card className="bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm border dark:border-slate-600 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                            {item.label}
                          </h4>
                          <p className="text-gray-700 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-200 transition-colors">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.a>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-8"
            >
              <Card className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-purple-900/40 dark:to-pink-900/40 border dark:border-purple-500/30">
                <CardContent className="p-6 text-center">
                  <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Quick Response Time</h4>
                  <p className="text-sm text-gray-700 dark:text-white">
                    I typically respond to messages within 24 hours. Let's create something amazing together!
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}