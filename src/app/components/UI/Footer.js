'use client';

import { motion } from 'framer-motion';
import { 
  Youtube, 
  Instagram, 
  Mail, 
  Heart, 
  ArrowUp, 
  MapPin, 
  Clock, 
  MessageCircle,
  ExternalLink
} from 'lucide-react';

const Footer = () => {
  const channelData = {
    channelName: "worldwidevideos07",
    ownerName: "Gavy",
    description: "Worldwidevideos07 is a vlog and lifestyle YouTube channel by Gavy, sharing daily life, travel experiences, UAE content, entertaining vlogs, and real moments from India to UAE journey.",
    socialLinks: {
      youtube: "https://youtube.com/@worldwidevideos07",
      instagram: "https://instagram.com/gavy_huni_07",
      email: "gavy@worldwidevideos07.com"
    },
    quickLinks: [
      { name: 'Home', href: '/' },
      { name: 'Videos', href: '/videos' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' }
    ],
    categories: [
      'Vlogs',
      'Daily Life',
      'UAE Lifestyle',
      'Travel',
      'Funny Moments'
    ],
    contactInfo: {
      location: 'United Arab Emirates',
      responseTime: 'Within 24-48 hours',
      businessHours: 'Mon - Fri: 9:00 AM - 6:00 PM'
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#3C5E3A]">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        />
          
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full flex items-center justify-center">
                <span className="text-[#0A0A0A] font-bold text-sm">G</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#A4C81A]">worldwidevideos07</h3>
                <p className="text-sm text-gray-400">by {channelData.ownerName}</p>
              </div>
            </div>
            
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {channelData.description}
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <motion.a
                href={channelData.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: "#A3C81A" }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-[#1A1A1A] border border-[#3C5E3A] rounded-lg text-gray-400 hover:text-[#A3C81A] hover:border-[#A3C81A] transition-all duration-300"
              >
                <Youtube size={20} />
              </motion.a>
              <motion.a
                href={channelData.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: "#A3C81A" }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-[#1A1A1A] border border-[#3C5E3A] rounded-lg text-gray-400 hover:text-[#A3C81A] hover:border-[#A3C81A] transition-all duration-300"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href={`mailto:${channelData.socialLinks.email}`}
                whileHover={{ scale: 1.1, color: "#A3C81A" }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-[#1A1A1A] border border-[#3C5E3A] rounded-lg text-gray-400 hover:text-[#A3C81A] hover:border-[#A3C81A] transition-all duration-300"
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-[#F5F5F5] mb-6 flex items-center">
              <div className="w-1 h-4 bg-[#A3C81A] rounded-full mr-3"></div>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {channelData.quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5, color: "#A3C81A" }}
                    className="text-gray-400 hover:text-[#A3C81A] transition-all duration-300 flex items-center space-x-2 group"
                  >
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span>{link.name}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Content Categories */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-[#F5F5F5] mb-6 flex items-center">
              <div className="w-1 h-4 bg-[#A3C81A] rounded-full mr-3"></div>
              Content Categories
            </h4>
            <div className="flex flex-wrap gap-2">
              {channelData.categories.map((category) => (
                <motion.span
                  key={category}
                  whileHover={{ scale: 1.05, backgroundColor: "#3C5E3A" }}
                  className="inline-block bg-[#1A1A1A] border border-[#3C5E3A] text-gray-400 text-sm px-3 py-1 rounded-full cursor-default hover:border-[#A3C81A] transition-all duration-300"
                >
                  {category}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-[#F5F5F5] mb-6 flex items-center">
              <div className="w-1 h-4 bg-[#A3C81A] rounded-full mr-3"></div>
              Get In Touch
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#A3C81A] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm font-medium">Location</p>
                  <p className="text-gray-400 text-sm">{channelData.contactInfo.location}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock size={18} className="text-[#A3C81A] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm font-medium">Response Time</p>
                  <p className="text-gray-400 text-sm">{channelData.contactInfo.responseTime}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MessageCircle size={18} className="text-[#A3C81A] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm font-medium">Business Hours</p>
                  <p className="text-gray-400 text-sm">{channelData.contactInfo.businessHours}</p>
                </div>
              </div>
            </div>

            {/* Newsletter Signup (Optional) */}
            <div className="mt-6">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] font-bold px-4 py-2 rounded-lg text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#A3C81A]/20"
              >
                <MessageCircle size={16} />
                <span>Send Message</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      

      {/* Bottom Bar */}
      <div className="border-t border-[#3C5E3A]">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-2 text-gray-400 text-sm"
            >
              <span>© {currentYear} {channelData.channelName}. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Made with</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <Heart size={14} className="text-red-500 mx-1" />
              </motion.div>
              <span>by {channelData.ownerName}</span>
            </motion.div>

            {/* Additional Links */}
            <div className="flex items-center space-x-6 text-sm">
              <motion.a
                href="/privacy"
                whileHover={{ color: "#A3C81A" }}
                className="text-gray-400 hover:text-[#A3C81A] transition-colors duration-300"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="/terms"
                whileHover={{ color: "#A3C81A" }}
                className="text-gray-400 hover:text-[#A3C81A] transition-colors duration-300"
              >
                Terms of Service
              </motion.a>
              
              {/* Back to Top Button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, backgroundColor: "#3C5E3A" }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center space-x-2 bg-[#1A1A1A] border border-[#3C5E3A] text-gray-400 hover:text-[#A3C81A] hover:border-[#A3C81A] px-3 py-2 rounded-lg transition-all duration-300"
              >
                <ArrowUp size={16} />
                <span className="text-sm">Top</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 md:hidden w-12 h-12 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] rounded-full shadow-lg flex items-center justify-center z-40"
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
};

export default Footer;