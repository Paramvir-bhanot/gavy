'use client' 
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from './components/UI/Navbar';   

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-poppins overflow-x-hidden">
      <Navbar />  
      <Head>
        <title>WorldwideVideos07 | Gavy's Vlog & Lifestyle Channel</title>
        <meta name="description" content="Daily life, travel experiences, UAE content, and entertaining vlogs from India to UAE journey" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      {/* Hero Section */}
      <header className="relative py-16 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3C5E3A] via-[#7FA77D] to-[#D0E4C9] opacity-10"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#A3C81A] shadow-lg">
                <img 
                  src="/images/profile.jpg" 
                  alt="Gavy - WorldwideVideos07" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">WorldwideVideos07</h1>
                <p className="text-xl text-[#A4C81A] mb-4">By Gavy</p>
                <p className="max-w-2xl text-lg opacity-90">
                  Sharing daily life, travel experiences, UAE content, entertaining vlogs, and real moments from India to UAE journey.
                </p>
              </div>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
              <div className="bg-[#1A1A1A] px-4 py-2 rounded-lg">
                <span className="text-[#A4C81A] font-medium">1.14K+</span> Subscribers
              </div>
              <div className="bg-[#1A1A1A] px-4 py-2 rounded-lg">
                <span className="text-[#A4C81A] font-medium">463</span> Videos
              </div>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a 
                  href="https://youtube.com/@worldwidevideos07" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                  YouTube
                </a>
                <a 
                  href="https://instagram.com/gavy_huni_07" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Categories Section */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Channel Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Vlogs", "Daily Life", "UAE Lifestyle", "Travel", 
              "Funny Moments", "Room Vlogs", "India to UAE Journey"
            ].map((category, index) => (
              <div 
                key={index}
                className="bg-[#1A1A1A] p-4 rounded-lg text-center transition-all duration-300 hover:bg-[#2A2A2A] hover:scale-105 cursor-pointer"
              >
                <span className="text-[#A4C81A] font-medium">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Featured Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Room fun volg part one",
                views: "11 views",
                posted: "6 days ago"
              },
              {
                title: "Hanging Garden in UAE",
                views: "33 views",
                posted: "5 months ago"
              },
              {
                title: "INDIA TO UAE VIDEO",
                views: "180 views",
                posted: "5 months ago"
              }
            ].map((video, index) => (
              <div 
                key={index}
                className="bg-[#1A1A1A] rounded-lg overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-[#A3C81A]/20"
              >
                <div className="h-48 bg-gradient-to-r from-[#3C5E3A] to-[#7FA77D] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-16 h-16 text-white opacity-70" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 px-2 py-1 rounded text-xs">
                    10:24
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">{video.title}</h3>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>{video.views}</span>
                    <span>{video.posted}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 px-4 md:px-8 bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">About WorldwideVideos07</h2>
          <p className="text-lg opacity-90 mb-6">
            Join Gavy on an exciting journey from India to the UAE, exploring daily life, travel adventures, 
            and authentic experiences. From room vlogs to exploring the beautiful landscapes of the UAE, 
            this channel brings you entertaining content with a personal touch.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-gradient-to-r from-[#3C5E3A] to-[#7FA77D] p-1 rounded-full">
              <div className="bg-[#1A1A1A] px-6 py-3 rounded-full">
                <span className="text-[#A4C81A] font-medium">Vlogs</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-[#3C5E3A] to-[#7FA77D] p-1 rounded-full">
              <div className="bg-[#1A1A1A] px-6 py-3 rounded-full">
                <span className="text-[#A4C81A] font-medium">Travel</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-[#3C5E3A] to-[#7FA77D] p-1 rounded-full">
              <div className="bg-[#1A1A1A] px-6 py-3 rounded-full">
                <span className="text-[#A4C81A] font-medium">UAE Lifestyle</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 border-t border-[#2A2A2A]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} WorldwideVideos07 | Created by Gavy
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a 
              href="https://youtube.com/@worldwidevideos07" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#A4C81A] transition-colors duration-300"
            >
              YouTube
            </a>
            <a 
              href="https://instagram.com/gavy_huni_07" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#A4C81A] transition-colors duration-300"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}