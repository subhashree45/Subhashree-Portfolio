import { motion } from "framer-motion";
import { Heart, Mail, Github, Linkedin, Instagram, Sparkles } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/subhashree45", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/subhashree-mishra-421106283/", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/subhashreemishra86?igsh=dmVxcjN6c212cnZo", label: "Instagram" },
    { icon: Mail, href: "mailto:subhashreemishrs45@gmail.com", label: "Email" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 text-white py-10 sm:py-14 lg:py-16 px-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, 360],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.5, 1, 1.5],
            rotate: [360, 0],
            opacity: [0.2, 0.1, 0.2]
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="text-logo text-2xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Subhashree Mishra
              </span>
            </div>
            <p className="text-body text-gray-300 leading-relaxed">
              Crafting digital experiences with passion, creativity, and a touch of magic.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <h3 className="text-heading text-lg mb-6 flex items-center justify-center">
              <Sparkles className="w-5 h-5 mr-2 text-pink-400" />
              Quick Links
            </h3>
            <nav className="space-y-3">
              {["About", "Skills", "Education", "Projects", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.1, x: 5 }}
                  className="block text-body text-gray-300 hover:text-pink-400 transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center md:text-right"
          >
            <h3 className="text-heading text-lg mb-6">Connect With Me</h3>
            <div className="flex justify-center md:justify-end space-x-4 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotateY: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <p className="text-body-small text-sm text-gray-400">
              Available for freelance projects
            </p>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-gray-700/50 mt-12 pt-8 text-center"
        >
          <p className="text-body-small text-gray-400 text-sm flex items-center justify-center">
            Made with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="mx-2"
            >
              <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
            </motion.span>
            by Subhashree Mishra © 2026. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}