'use client';

import { motion } from 'framer-motion';
import { Youtube, Instagram, Users, Video, Award, Calendar, MapPin, Heart } from 'lucide-react';
import Navbar from '@/src/app/components/UI/Navbar';

const channelData = {
  channelName: "worldwidevideos07",
  ownerName: "Gavy",
  description: "Worldwidevideos07 is a vlog and lifestyle YouTube channel by Gavy, sharing daily life, travel experiences, UAE content, entertaining vlogs, and real moments from India to UAE journey.",
  profileImage: "/images/profile.jpg",
  subscriberCount: "1.14K+",
  totalVideos: 463,
  totalViews: "50K+",
  joinDate: "2023",
  location: "United Arab Emirates",
  categories: [
    "Vlogs",
    "Daily Life",
    "UAE Lifestyle",
    "Travel",
    "Funny Moments",
    "Room Vlogs",
    "India to UAE Journey"
  ],
  socialLinks: {
    youtube: "https://youtube.com/@worldwidevideos07",
    instagram: "https://instagram.com/gavy_huni_07"
  },
  achievements: [
    { icon: Users, value: "1.14K+", label: "Subscribers" },
    { icon: Video, value: "463", label: "Videos" },
    { icon: Award, value: "50K+", label: "Total Views" },
    { icon: Calendar, value: "2023", label: "Started" }
  ],
  journey: [
    {
      year: "2023",
      title: "Channel Launch",
      description: "Started Worldwidevideos07 to share daily life experiences"
    },
    {
      year: "2023",
      title: "India to UAE Journey",
      description: "Documented the exciting move from India to United Arab Emirates"
    },
    {
      year: "2024",
      title: "Content Expansion",
      description: "Expanded to include travel vlogs, lifestyle content, and cultural experiences"
    },
    {
      year: "Present",
      title: "Growing Community",
      description: "Building an amazing community of viewers who enjoy authentic content"
    }
  ]
};

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#D0E4C9] via-[#7FA77D] to-[#A3C81A] bg-clip-text text-transparent">
                About Me
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-[#A4C81A] max-w-3xl mx-auto">
              Get to know the person behind {channelData.channelName}
            </p>
          </motion.div>

          {/* Profile Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-20"
          >
            <div className="lg:w-1/3 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <div className="w-64 h-64 rounded-full bg-gradient-to-r from-[#D0E4C9] via-[#7FA77D] to-[#3C5E3A] p-2">
                  <div className="w-full h-full bg-[#1A1A1A] rounded-full flex items-center justify-center">
                    <span className="text-6xl font-bold text-[#A4C81A]">G</span>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#A3C81A] to-[#7FA77D] opacity-20 blur-lg"
                />
              </motion.div>
            </div>

            <div className="lg:w-2/3 text-center lg:text-left">
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-6 text-[#A4C81A]"
              >
                Hey, I'm {channelData.ownerName} 👋
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed"
              >
                Welcome to my world! I'm the creator behind {channelData.channelName}, 
                a passionate content creator who loves sharing authentic moments from daily life, 
                travel adventures, and the incredible journey from India to the UAE.
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-300 mb-8 leading-relaxed"
              >
                My channel is all about keeping it real - from funny room vlogs to exploring 
                the beautiful landscapes of the UAE. I believe in creating content that 
                inspires, entertains, and connects people from around the world.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center gap-4 text-gray-400"
              >
                <div className="flex items-center space-x-2">
                  <MapPin size={20} className="text-[#A3C81A]" />
                  <span>{channelData.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar size={20} className="text-[#A3C81A]" />
                  <span>Creating since {channelData.joinDate}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {channelData.achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                variants={cardVariants}
                whileHover="hover"
                className="bg-[#1A1A1A] rounded-2xl p-6 text-center border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full">
                    <achievement.icon size={24} className="text-[#0A0A0A]" />
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#A4C81A] mb-2">
                  {achievement.value}
                </h3>
                <p className="text-gray-400">{achievement.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 px-4 bg-[#1A1A1A]">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#A4C81A]"
          >
            My Journey
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#D0E4C9] via-[#7FA77D] to-[#3C5E3A]"></div>

            {channelData.journey.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#0A0A0A] p-6 rounded-2xl border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300"
                  >
                    <div className="text-[#A3C81A] font-bold text-lg mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold text-[#F5F5F5] mb-3">{item.title}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </motion.div>
                </div>
                
                <div className="w-8 h-8 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full border-4 border-[#1A1A1A] z-10"></div>
                
                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Categories */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#A4C81A]"
          >
            What I Create
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {channelData.categories.map((category, index) => (
              <motion.div
                key={category}
                variants={cardVariants}
                whileHover="hover"
                className="bg-[#1A1A1A] rounded-xl p-6 text-center border border-[#3C5E3A] hover:border-[#A3C81A] group cursor-pointer transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Video size={24} className="text-[#0A0A0A]" />
                </div>
                <h3 className="font-semibold text-[#F5F5F5] group-hover:text-[#A3C81A] transition-colors duration-300">
                  {category}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1A1A1A] to-[#3C5E3A]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto text-center max-w-4xl"
        >
          <Heart className="w-16 h-16 mx-auto mb-8 text-[#A3C81A]" />
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#F5F5F5]">
            My Mission
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
            "To create authentic, entertaining content that brings people together, 
            shares cultural experiences, and inspires others to embrace their journey 
            while staying true to themselves."
          </p>
          <div className="text-[#A4C81A] font-semibold">
            - {channelData.ownerName}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#A4C81A]">
            Join Our Community
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of this amazing journey! Subscribe to my channel and follow along 
            as we explore life, travel, and create unforgettable memories together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.a
              href={channelData.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#A3C81A]/20"
            >
              <Youtube size={24} />
              <span>Subscribe on YouTube</span>
            </motion.a>
            <motion.a
              href={channelData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-[#1A1A1A] border border-[#3C5E3A] text-[#F5F5F5] font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:border-[#A3C81A] hover:text-[#A3C81A]"
            >
              <Instagram size={24} />
              <span>Follow on Instagram</span>
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#3C5E3A] py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center space-y-6"
          >
            <div className="flex space-x-6">
              <motion.a
                whileHover={{ scale: 1.2, color: "#A3C81A" }}
                href={channelData.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300"
              >
                <Youtube size={28} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, color: "#A3C81A" }}
                href={channelData.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300"
              >
                <Instagram size={28} />
              </motion.a>
            </div>
            
            <p className="text-gray-400">
              © {new Date().getFullYear()} {channelData.channelName}. All rights reserved.
            </p>
            <p className="text-[#A3C81A] text-sm">
              Created with ❤️ by {channelData.ownerName}
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}