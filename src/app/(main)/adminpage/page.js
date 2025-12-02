'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Video, 
  Eye, 
  TrendingUp, 
  Calendar, 
  BarChart3,
  Upload,
  Settings,
  LogOut,
  MessageSquare,
  DollarSign,
  Globe,
  Bell,
  Search,
  Menu,
  X,
  Filter,
  Download,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Clock,
  ThumbsUp,
  Share2,
  Youtube,
  Instagram,
  ExternalLink
} from 'lucide-react';

const AdminPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [adminData, setAdminData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching admin data
    const fetchAdminData = async () => {
      try {
        // In real app, fetch from localStorage or API
        const storedData = localStorage.getItem('adminData');
        if (storedData) {
          setAdminData(JSON.parse(storedData));
        } else {
          // Demo data
          setAdminData({
            name: 'Gavy',
            email: 'admin@worldwidevideos07.com',
            role: 'Administrator',
            avatar: 'G',
            lastLogin: '2 hours ago'
          });
        }
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    sessionStorage.removeItem('adminData');
    window.location.href = '/admin/login';
  };

  const stats = [
    { 
      icon: Users, 
      label: 'Total Subscribers', 
      value: '1,147', 
      change: '+12.5%', 
      color: 'from-[#A3C81A] to-[#7FA77D]' 
    },
    { 
      icon: Video, 
      label: 'Videos Published', 
      value: '463', 
      change: '+8', 
      color: 'from-[#7FA77D] to-[#3C5E3A]' 
    },
    { 
      icon: Eye, 
      label: 'Total Views', 
      value: '52,847', 
      change: '+2.4K', 
      color: 'from-[#3C5E3A] to-[#7FA77D]' 
    },
    { 
      icon: TrendingUp, 
      label: 'Engagement Rate', 
      value: '4.8%', 
      change: '+0.3%', 
      color: 'from-[#D0E4C9] to-[#A3C81A]' 
    },
  ];

  const recentVideos = [
    {
      id: 1,
      title: 'Room fun volg part one',
      views: '11',
      likes: '8',
      comments: '3',
      published: '6 days ago',
      status: 'published'
    },
    {
      id: 2,
      title: 'Hanging Garden in UAE',
      views: '33',
      likes: '15',
      comments: '7',
      published: '5 months ago',
      status: 'published'
    },
    {
      id: 3,
      title: 'INDIA TO UAE VIDEO',
      views: '180',
      likes: '42',
      comments: '21',
      published: '5 months ago',
      status: 'published'
    },
  ];

  const recentComments = [
    {
      id: 1,
      user: 'John Doe',
      comment: 'Love your content! Keep up the great work.',
      video: 'Room fun volg part one',
      time: '2 hours ago',
      status: 'approved'
    },
    {
      id: 2,
      user: 'Sarah Smith',
      comment: 'Amazing travel vlog! When are you visiting Dubai?',
      video: 'Hanging Garden in UAE',
      time: '1 day ago',
      status: 'pending'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      comment: 'Your journey from India to UAE is inspiring!',
      video: 'INDIA TO UAE VIDEO',
      time: '3 days ago',
      status: 'approved'
    },
  ];

  const analyticsData = {
    views: [1200, 1900, 3000, 5000, 2000, 3000, 4000],
    subscribers: [100, 200, 300, 400, 500, 600, 700],
    engagement: [2.5, 3.2, 4.1, 3.8, 4.5, 4.2, 4.8]
  };

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'videos', label: 'Video Manager', icon: Video },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'comments', label: 'Comments', icon: MessageSquare },
    { id: 'upload', label: 'Upload Video', icon: Upload },
    { id: 'monetization', label: 'Monetization', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#3C5E3A] border-t-[#A3C81A] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#A4C81A]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#1A1A1A] border-b border-[#3C5E3A] p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg bg-[#0A0A0A] border border-[#3C5E3A] text-gray-400"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full flex items-center justify-center">
              <span className="text-[#0A0A0A] font-bold text-sm">{adminData?.avatar}</span>
            </div>
            <span className="text-sm font-medium">{adminData?.name}</span>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: sidebarOpen || window.innerWidth >= 1024 ? 0 : -300 }}
          transition={{ duration: 0.3 }}
          className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#1A1A1A] border-r border-[#3C5E3A] z-40 lg:z-0 overflow-y-auto ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Sidebar Header */}
          <div className="p-6 border-b border-[#3C5E3A]">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-lg flex items-center justify-center">
                <span className="text-[#0A0A0A] font-bold text-lg">G</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#A4C81A]">Worldwidevideos07</h1>
                <p className="text-xs text-gray-400">Admin Panel</p>
              </div>
            </div>

            {/* Admin Info */}
            <div className="bg-[#0A0A0A] rounded-lg p-4 border border-[#3C5E3A]">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-[#A3C81A] to-[#7FA77D] rounded-full flex items-center justify-center">
                  <span className="text-[#0A0A0A] font-bold">{adminData?.avatar}</span>
                </div>
                <div>
                  <p className="font-medium">{adminData?.name}</p>
                  <p className="text-xs text-gray-400">{adminData?.role}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <Clock size={12} className="mr-1" />
                Last login: {adminData?.lastLogin}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4">
            <ul className="space-y-1">
              {sidebarItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      if (window.innerWidth < 1024) setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                      activeTab === item.id
                        ? 'bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] font-semibold'
                        : 'text-gray-400 hover:text-[#A3C81A] hover:bg-[#0A0A0A]'
                    }`}
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick Actions */}
          <div className="p-4 border-t border-[#3C5E3A]">
            <h3 className="text-sm font-medium text-gray-400 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] font-medium py-2 px-4 rounded-lg hover:opacity-90 transition-opacity duration-300">
                <Upload size={16} />
                <span>Upload Video</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 bg-[#0A0A0A] border border-[#3C5E3A] text-gray-400 py-2 px-4 rounded-lg hover:text-[#A3C81A] hover:border-[#A3C81A] transition-all duration-300">
                <Globe size={16} />
                <span>View Channel</span>
              </button>
            </div>
          </div>

          {/* Logout Button */}
          <div className="p-4 border-t border-[#3C5E3A]">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 text-gray-400 hover:text-[#FF6B6B] py-2 px-4 rounded-lg hover:bg-[#0A0A0A] transition-all duration-300"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Top Bar */}
          <header className="hidden lg:block bg-[#1A1A1A] border-b border-[#3C5E3A] p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search videos, analytics, comments..."
                    className="w-full bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#A3C81A] focus:ring-1 focus:ring-[#A3C81A] transition-colors duration-300"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="p-2 rounded-lg bg-[#0A0A0A] border border-[#3C5E3A] text-gray-400 hover:text-[#A3C81A] hover:border-[#A3C81A] transition-colors duration-300 relative">
                  <Bell size={20} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#A3C81A] rounded-full"></span>
                </button>
                
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="font-medium">{adminData?.name}</p>
                    <p className="text-xs text-gray-400">{adminData?.role}</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full flex items-center justify-center">
                    <span className="text-[#0A0A0A] font-bold">{adminData?.avatar}</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard Content */}
          <main className="p-4 lg:p-6">
            {/* Welcome Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="bg-gradient-to-r from-[#1A1A1A] to-[#3C5E3A] rounded-2xl p-6 lg:p-8 border border-[#3C5E3A]">
                <h1 className="text-2xl lg:text-3xl font-bold text-[#F5F5F5] mb-2">
                  Welcome back, {adminData?.name}! 👋
                </h1>
                <p className="text-gray-300">
                  Here's what's happening with your channel today.
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-[#1A1A1A] rounded-xl p-4 lg:p-6 border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-lg`}>
                      <stat.icon className="text-[#0A0A0A]" size={24} />
                    </div>
                    <span className="text-sm text-green-400 bg-green-400/10 px-2 py-1 rounded">
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Charts and Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Recent Videos */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-[#1A1A1A] rounded-xl p-6 border border-[#3C5E3A]"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#A4C81A] flex items-center">
                    <Video className="mr-2" size={20} />
                    Recent Videos
                  </h2>
                  <button className="text-sm text-[#A3C81A] hover:text-[#D0E4C9] transition-colors duration-300">
                    View All
                  </button>
                </div>
                
                <div className="space-y-4">
                  {recentVideos.map((video) => (
                    <div
                      key={video.id}
                      className="flex items-center justify-between p-4 bg-[#0A0A0A] rounded-lg border border-[#3C5E3A] hover:border-[#A3C81A] transition-colors duration-300"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-white mb-1">{video.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center">
                            <Eye size={14} className="mr-1" />
                            {video.views} views
                          </span>
                          <span className="flex items-center">
                            <ThumbsUp size={14} className="mr-1" />
                            {video.likes} likes
                          </span>
                          <span>{video.published}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-[#A3C81A] transition-colors duration-300">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-[#FF6B6B] transition-colors duration-300">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Comments */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-[#1A1A1A] rounded-xl p-6 border border-[#3C5E3A]"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#A4C81A] flex items-center">
                    <MessageSquare className="mr-2" size={20} />
                    Recent Comments
                  </h2>
                  <button className="text-sm text-[#A3C81A] hover:text-[#D0E4C9] transition-colors duration-300">
                    View All
                  </button>
                </div>
                
                <div className="space-y-4">
                  {recentComments.map((comment) => (
                    <div
                      key={comment.id}
                      className="p-4 bg-[#0A0A0A] rounded-lg border border-[#3C5E3A] hover:border-[#A3C81A] transition-colors duration-300"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-white">{comment.user}</h4>
                          <p className="text-sm text-gray-400">{comment.video}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          comment.status === 'approved' 
                            ? 'bg-green-400/10 text-green-400'
                            : 'bg-yellow-400/10 text-yellow-400'
                        }`}>
                          {comment.status}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mb-3">{comment.comment}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{comment.time}</span>
                        <div className="flex items-center space-x-2">
                          <button className="text-xs text-green-400 hover:text-green-300 transition-colors duration-300">
                            Approve
                          </button>
                          <button className="text-xs text-red-400 hover:text-red-300 transition-colors duration-300">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quick Stats & Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Channel Performance */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="lg:col-span-2 bg-[#1A1A1A] rounded-xl p-6 border border-[#3C5E3A]"
              >
                <h2 className="text-xl font-bold text-[#A4C81A] mb-6">Channel Performance</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Average Watch Time', value: '4:32', change: '+12s' },
                    { label: 'Click-Through Rate', value: '8.2%', change: '+0.4%' },
                    { label: 'Shares', value: '156', change: '+23' },
                    { label: 'Subscribers Gained', value: '47', change: '+5' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-[#3C5E3A] last:border-0">
                      <span className="text-gray-300">{item.label}</span>
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-white">{item.value}</span>
                        <span className="text-sm text-green-400">{item.change}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="bg-[#1A1A1A] rounded-xl p-6 border border-[#3C5E3A]"
              >
                <h2 className="text-xl font-bold text-[#A4C81A] mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-4 bg-[#0A0A0A] rounded-lg border border-[#3C5E3A] hover:border-[#A3C81A] hover:text-[#A3C81A] transition-all duration-300 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-lg">
                        <Upload size={18} className="text-[#0A0A0A]" />
                      </div>
                      <span>Upload New Video</span>
                    </div>
                    <ExternalLink size={16} className="text-gray-400 group-hover:text-[#A3C81A]" />
                  </button>
                  
                  <button className="w-full flex items-center justify-between p-4 bg-[#0A0A0A] rounded-lg border border-[#3C5E3A] hover:border-[#A3C81A] hover:text-[#A3C81A] transition-all duration-300 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-[#3C5E3A] to-[#7FA77D] rounded-lg">
                        <BarChart3 size={18} className="text-[#0A0A0A]" />
                      </div>
                      <span>View Analytics</span>
                    </div>
                    <ExternalLink size={16} className="text-gray-400 group-hover:text-[#A3C81A]" />
                  </button>
                  
                  <button className="w-full flex items-center justify-between p-4 bg-[#0A0A0A] rounded-lg border border-[#3C5E3A] hover:border-[#A3C81A] hover:text-[#A3C81A] transition-all duration-300 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-[#A3C81A] to-[#D0E4C9] rounded-lg">
                        <Settings size={18} className="text-[#0A0A0A]" />
                      </div>
                      <span>Channel Settings</span>
                    </div>
                    <ExternalLink size={16} className="text-gray-400 group-hover:text-[#A3C81A]" />
                  </button>
                </div>
              </motion.div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;