'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../components/Nabvar';Remove-Item -Pathlock -Force
import { Play, Calendar, Eye, Filter, Search, Clock, ThumbsUp, Share, Youtube, ChevronDown, Grid, List } from 'lucide-react';

const channelData = {
  channelName: "worldwidevideos07",
  ownerName: "Gavy",
  socialLinks: {
    youtube: "https://youtube.com/@worldwidevideos07",
    instagram: "https://instagram.com/gavy_huni_07"
  },
  categories: [
    "All",
    "Vlogs",
    "Daily Life",
    "UAE Lifestyle",
    "Travel",
    "Funny Moments",
    "Room Vlogs",
    "India to UAE Journey"
  ]
};

// Extended video data with more content
const videoData = [
  {
    id: 1,
    title: "Room fun volg part one",
    thumbnail: "/images/video1.jpg",
    url: "https://www.youtube.com/watch?v=roomfun1",
    views: "11 views",
    posted: "6 days ago",
    duration: "15:30",
    likes: "8",
    category: "Room Vlogs",
    description: "Join me for some fun room activities and behind-the-scenes moments!",
    featured: true
  },
  {
    id: 2,
    title: "Hanging Garden in UAE",
    thumbnail: "/images/video2.jpg",
    url: "https://www.youtube.com/watch?v=hanginggarden",
    views: "33 views",
    posted: "5 months ago",
    duration: "22:15",
    likes: "15",
    category: "Travel",
    description: "Exploring the beautiful Hanging Gardens in UAE - an amazing experience!",
    featured: true
  },
  {
    id: 3,
    title: "INDIA TO UAE VIDEO",
    thumbnail: "/images/video3.jpg",
    url: "https://www.youtube.com/watch?v=indiatouae",
    views: "180 views",
    posted: "5 months ago",
    duration: "28:45",
    likes: "42",
    category: "India to UAE Journey",
    description: "My complete journey from India to UAE - packing, airport, and first impressions!",
    featured: true
  },
  {
    id: 4,
    title: "Daily Life in Dubai Vlog",
    thumbnail: "/images/video4.jpg",
    url: "https://www.youtube.com/watch?v=dubaivlog",
    views: "89 views",
    posted: "2 months ago",
    duration: "18:20",
    likes: "23",
    category: "Daily Life",
    description: "A typical day in my life living in Dubai - morning routine to evening activities."
  },
  {
    id: 5,
    title: "Funny Moments Compilation",
    thumbnail: "/images/video5.jpg",
    url: "https://www.youtube.com/watch?v=funnycompilation",
    views: "156 views",
    posted: "3 months ago",
    duration: "12:45",
    likes: "67",
    category: "Funny Moments",
    description: "Best funny moments from my vlogs - guaranteed to make you laugh!"
  },
  {
    id: 6,
    title: "UAE Food Tour",
    thumbnail: "/images/video6.jpg",
    url: "https://www.youtube.com/watch?v=uaefood",
    views: "94 views",
    posted: "4 months ago",
    duration: "25:10",
    likes: "38",
    category: "UAE Lifestyle",
    description: "Trying traditional and modern UAE cuisine - delicious food adventure!"
  },
  {
    id: 7,
    title: "Room Makeover Time-lapse",
    thumbnail: "/images/video7.jpg",
    url: "https://www.youtube.com/watch?v=roommakeover",
    views: "72 views",
    posted: "1 month ago",
    duration: "8:35",
    likes: "29",
    category: "Room Vlogs",
    description: "Watch my room transformation from start to finish in this time-lapse video."
  },
  {
    id: 8,
    title: "Travel Tips for UAE",
    thumbnail: "/images/video8.jpg",
    url: "https://www.youtube.com/watch?v=travelguide",
    views: "203 views",
    posted: "6 months ago",
    duration: "19:50",
    likes: "78",
    category: "Travel",
    description: "Essential travel tips and must-know information for visiting UAE."
  }
];

export default function Videos() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort videos
  const filteredVideos = useMemo(() => {
    let filtered = videoData;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(video => video.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort videos
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.posted) - new Date(b.posted));
        break;
      case 'views':
        filtered.sort((a, b) => parseInt(b.views) - parseInt(a.views));
        break;
      case 'likes':
        filtered.sort((a, b) => parseInt(b.likes) - parseInt(a.likes));
        break;
      default:
        break;
    }

    return filtered;
  }, [selectedCategory, searchQuery, sortBy]);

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
        duration: 0.5,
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
        duration: 0.4
      }
    },
    hover: {
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.3
      }
    }
  };

  const featuredVideos = videoData.filter(video => video.featured);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#D0E4C9] via-[#7FA77D] to-[#A3C81A] bg-clip-text text-transparent">
                Videos
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-[#A4C81A]">
              {videoData.length}+ videos and counting!
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Explore my collection of vlogs, travel adventures, daily life moments, and much more from India to UAE journey.
          </motion.p>
        </motion.div>
      </section>

      {/* Featured Videos */}
      {featuredVideos.length > 0 && (
        <section className="py-12 px-4 bg-gradient-to-r from-[#1A1A1A] to-[#3C5E3A]/20">
          <div className="container mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold mb-8 text-[#A4C81A] flex items-center"
            >
              <div className="w-2 h-8 bg-[#A3C81A] rounded-full mr-4"></div>
              Featured Videos
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  className="group cursor-pointer"
                >
                  <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300">
                    <div className="relative aspect-video bg-gradient-to-br from-[#3C5E3A] to-[#1A1A1A] overflow-hidden">
                      {/* Video thumbnail placeholder */}
                      <div className="w-full h-full flex items-center justify-center">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-20 h-20 bg-[#A3C81A] rounded-full flex items-center justify-center group-hover:bg-[#7FA77D] transition-colors duration-300"
                        >
                          <Play size={32} className="text-[#0A0A0A] ml-1" />
                        </motion.div>
                      </div>
                      
                      {/* Video duration */}
                      <div className="absolute bottom-4 right-4 bg-[#0A0A0A]/90 px-2 py-1 rounded-lg text-sm">
                        {video.duration}
                      </div>
                      
                      {/* Featured badge */}
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-[#A3C81A] to-[#7FA77D] text-[#0A0A0A] px-3 py-1 rounded-full text-sm font-bold">
                        Featured
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-[#A3C81A] transition-colors duration-300">
                        {video.title}
                      </h3>
                      <p className="text-gray-300 mb-4 line-clamp-2">
                        {video.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Eye size={16} />
                            <span>{video.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <ThumbsUp size={16} />
                            <span>{video.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar size={16} />
                            <span>{video.posted}</span>
                          </div>
                        </div>
                        <span className="bg-[#3C5E3A] px-2 py-1 rounded text-xs">
                          {video.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters and Search Section */}
      <section className="py-12 px-4 bg-[#1A1A1A]">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative flex-1 max-w-md"
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg pl-12 pr-4 py-3 text-[#F5F5F5] placeholder-gray-500 focus:outline-none focus:border-[#A3C81A] focus:ring-1 focus:ring-[#A3C81A] transition-colors duration-300"
              />
            </motion.div>

            {/* View Controls */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-4"
            >
              {/* View Mode Toggle */}
              <div className="flex bg-[#0A0A0A] rounded-lg border border-[#3C5E3A] p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors duration-300 ${
                    viewMode === 'grid' ? 'bg-[#3C5E3A] text-[#A3C81A]' : 'text-gray-400'
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors duration-300 ${
                    viewMode === 'list' ? 'bg-[#3C5E3A] text-[#A3C81A]' : 'text-gray-400'
                  }`}
                >
                  <List size={20} />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg px-4 py-3 text-gray-400 hover:text-[#F5F5F5] hover:border-[#A3C81A] transition-colors duration-300"
                >
                  <Filter size={18} />
                  <span>Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}</span>
                  <ChevronDown size={16} />
                </button>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-48 bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg shadow-lg z-10"
                    >
                      {['newest', 'oldest', 'views', 'likes'].map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setSortBy(option);
                            setShowFilters(false);
                          }}
                          className={`w-full text-left px-4 py-3 hover:bg-[#1A1A1A] transition-colors duration-200 ${
                            sortBy === option ? 'text-[#A3C81A] bg-[#1A1A1A]' : 'text-gray-400'
                          }`}
                        >
                          {option.charAt(0).toUpperCase() + option.slice(1)}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-3 mt-6"
          >
            {channelData.categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] font-bold border-transparent'
                    : 'bg-[#0A0A0A] border-[#3C5E3A] text-gray-400 hover:border-[#A3C81A] hover:text-[#F5F5F5]'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Videos Grid/List */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-8"
          >
            <p className="text-gray-400">
              Showing {filteredVideos.length} of {videoData.length} videos
            </p>
            <div className="text-[#A3C81A] font-semibold">
              {selectedCategory !== 'All' && `Category: ${selectedCategory}`}
            </div>
          </motion.div>

          {/* Videos Display */}
          <AnimatePresence mode="wait">
            {filteredVideos.length > 0 ? (
              <motion.div
                key={viewMode}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'space-y-6'
                }
              >
                {filteredVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    variants={cardVariants}
                    whileHover="hover"
                    layout
                    className={`group cursor-pointer ${
                      viewMode === 'list'
                        ? 'flex gap-6 bg-[#1A1A1A] rounded-2xl p-4 border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300'
                        : 'bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300'
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className={`relative ${
                      viewMode === 'list' 
                        ? 'w-48 h-32 flex-shrink-0' 
                        : 'aspect-video'
                    } bg-gradient-to-br from-[#3C5E3A] to-[#1A1A1A] overflow-hidden`}>
                      <div className="w-full h-full flex items-center justify-center">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-12 h-12 bg-[#A3C81A] rounded-full flex items-center justify-center group-hover:bg-[#7FA77D] transition-colors duration-300"
                        >
                          <Play size={20} className="text-[#0A0A0A] ml-1" />
                        </motion.div>
                      </div>
                      
                      {/* Duration */}
                      <div className="absolute bottom-2 right-2 bg-[#0A0A0A]/90 px-2 py-1 rounded text-xs">
                        {video.duration}
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className={viewMode === 'list' ? 'flex-1 py-2' : 'p-4'}>
                      <h3 className={`font-bold mb-2 group-hover:text-[#A3C81A] transition-colors duration-300 ${
                        viewMode === 'list' ? 'text-lg' : 'text-md'
                      }`}>
                        {video.title}
                      </h3>
                      
                      {viewMode === 'list' && (
                        <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                          {video.description}
                        </p>
                      )}
                      
                      <div className={`flex items-center justify-between text-sm text-gray-400 ${
                        viewMode === 'list' ? 'flex-wrap gap-2' : ''
                      }`}>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1">
                            <Eye size={14} />
                            <span>{video.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <ThumbsUp size={14} />
                            <span>{video.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>{video.posted}</span>
                          </div>
                        </div>
                        <span className="bg-[#3C5E3A] px-2 py-1 rounded text-xs">
                          {video.category}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-[#1A1A1A] rounded-full flex items-center justify-center">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-400 mb-4">No videos found</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Try adjusting your search or filter criteria to find what you're looking for.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1A1A1A] to-[#3C5E3A]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#F5F5F5]">
            Want More Content?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to my YouTube channel to never miss a new video and join our growing community!
          </p>
          <motion.a
            href={channelData.socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 bg-[#A3C81A] text-[#0A0A0A] font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#A3C81A]/30"
          >
            <Youtube size={24} />
            <span>Subscribe on YouTube</span>
          </motion.a>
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