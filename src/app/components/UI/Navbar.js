'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Menu, X, Youtube, Instagram, Home, Video, User, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const channelData = {
    channelName: "worldwidevideos07",
    ownerName: "Gavy",
    socialLinks: {
      youtube: "https://youtube.com/@worldwidevideos07",
      instagram: "https://instagram.com/gavy_huni_07"
    }
  };

  const navItems = [
    { name: 'Home', href: '/#home', icon: Home },
    { name: 'Videos', href: '/videos', icon: Video },
    { name: 'About', href: '/about', icon: User },
    { name: 'Contact', href: '/contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const router = useRouter();

  const scrollToSection = (href) => {
    // Resolve href relative to current origin so we can parse pathname and hash
    try {
      const url = new URL(href, window.location.origin);
      const { pathname, hash } = url;

      if (hash) {
        // If we need to navigate to a different pathname first
        if (pathname !== window.location.pathname) {
          router.push(pathname);
          // Wait briefly for route change to occur, then try to scroll
          setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 250);
        } else {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Normal internal navigation
        if (pathname !== window.location.pathname) {
          router.push(pathname);
        }
      }
    } catch (err) {
      // Fallback for plain hashes or unexpected hrefs
      if (href && href.startsWith('#')) {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push(href);
      }
    }

    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#3C5E3A]' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => scrollToSection('#home')}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full flex items-center justify-center">
                <span className="text-[#0A0A0A] font-bold text-sm">G</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-[#A4C81A]">worldwidevideos07</h1>
                <p className="text-xs text-gray-400">by {channelData.ownerName}</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    color: "#A3C81A"
                  }}
                  className="text-[#F5F5F5] hover:text-[#A3C81A] transition-all duration-300 font-medium flex items-center space-x-1"
                >
                  <item.icon size={16} />
                  <span>{item.name}</span>
                </motion.a>
              ))}
            </div>

            {/* Social Links & Mobile Menu Button */}
            <div className="flex items-center space-x-4">
              {/* Social Links - Desktop */}
              <div className="hidden md:flex items-center space-x-4">
                <motion.a
                  href={channelData.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: "#A3C81A" }}
                  className="text-[#F5F5F5] hover:text-[#A3C81A] transition-colors duration-300"
                >
                  <Youtube size={20} />
                </motion.a>
                <motion.a
                  href={channelData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: "#A3C81A" }}
                  className="text-[#F5F5F5] hover:text-[#A3C81A] transition-colors duration-300"
                >
                  <Instagram size={20} />
                </motion.a>
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-lg bg-[#1A1A1A] border border-[#3C5E3A] text-[#F5F5F5]"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-[#0A0A0A] border-t border-[#3C5E3A]"
            >
              <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col space-y-6">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ x: 10, color: "#A3C81A" }}
                      className="text-[#F5F5F5] hover:text-[#A3C81A] transition-all duration-300 font-medium flex items-center space-x-3 py-2"
                    >
                      <item.icon size={20} />
                      <span className="text-lg">{item.name}</span>
                    </motion.a>
                  ))}
                  
                  {/* Mobile Social Links */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex space-x-6 pt-4 border-t border-[#3C5E3A]"
                  >
                    <motion.a
                      href={channelData.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, color: "#A3C81A" }}
                      className="text-[#F5F5F5] hover:text-[#A3C81A] transition-colors duration-300 p-2"
                    >
                      <Youtube size={24} />
                    </motion.a>
                    <motion.a
                      href={channelData.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, color: "#A3C81A" }}
                      className="text-[#F5F5F5] hover:text-[#A3C81A] transition-colors duration-300 p-2"
                    >
                      <Instagram size={24} />
                    </motion.a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Background Overlay for Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;