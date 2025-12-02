'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2, Lock, Mail, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate API call - Replace with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Hardcoded admin credentials for demo
      const adminCredentials = {
        email: 'admin@worldwidevideos07.com',
        password: 'admin123'
      };

      if (email === adminCredentials.email && password === adminCredentials.password) {
        // Store admin data (in a real app, you'd get this from your API)
        const adminData = {
          token: 'your-jwt-token-here',
          name: 'Gavy',
          email: email,
          role: 'admin'
        };

        localStorage.setItem('adminToken', adminData.token);
        localStorage.setItem('adminData', JSON.stringify({
          name: adminData.name,
          email: adminData.email,
          role: adminData.role
        }));

        sessionStorage.setItem('adminData', JSON.stringify({
          name: adminData.name,
          email: adminData.email,
          role: adminData.role
        }));

        // Redirect to admin dashboard
        router.push('/admin/dashboard');
      } else {
        throw new Error('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A] flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#A3C81A]/10 to-[#7FA77D]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-[#3C5E3A]/10 to-[#7FA77D]/10 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md relative z-10"
      >
        {/* Logo/Brand Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <div className="relative inline-block mb-6">
            <div className="w-16 h-16 mx-auto bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-2xl flex items-center justify-center shadow-lg">
              <Lock size={28} className="text-[#0A0A0A]" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#A3C81A] to-[#7FA77D] opacity-20 blur-md"
            />
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-[#D0E4C9] via-[#7FA77D] to-[#A3C81A] bg-clip-text text-transparent">
              Admin Login
            </span>
          </h1>
          <p className="text-[#A4C81A]">Access your Worldwidevideos07 dashboard</p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="bg-[#2A1A1A] border border-[#FF6B6B] rounded-xl p-4 flex items-start space-x-3 backdrop-blur-sm">
              <AlertCircle className="h-5 w-5 text-[#FF6B6B] mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-[#FF6B6B]">Authentication Failed</h3>
                <p className="text-sm text-[#FF9999] mt-1">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Login Card */}
        <motion.div
          variants={itemVariants}
          className="bg-[#1A1A1A]/80 backdrop-blur-sm rounded-2xl border border-[#3C5E3A] shadow-2xl overflow-hidden"
        >
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-[#A4C81A]">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={20} className="text-[#7FA77D] group-focus-within:text-[#A3C81A]" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#A3C81A] focus:border-transparent transition-all duration-300"
                    placeholder="admin@worldwidevideos07.com"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-[#A4C81A]">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={20} className="text-[#7FA77D] group-focus-within:text-[#A3C81A]" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-10 py-3 bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#A3C81A] focus:border-transparent transition-all duration-300"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-[#A3C81A] transition-colors duration-300"
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Demo Credentials */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-[#0A0A0A]/50 border border-[#3C5E3A] rounded-lg p-4"
              >
                <p className="text-sm text-gray-400 mb-2">Demo Credentials:</p>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Email: admin@worldwidevideos07.com</p>
                  <p className="text-xs text-gray-500">Password: admin123</p>
                </div>
              </motion.div>

              {/* Submit Button */}
              <div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={!loading ? { scale: 1.02 } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  className={`w-full py-3 px-4 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-[#A3C81A] focus:ring-offset-2 focus:ring-offset-[#1A1A1A] transition-all duration-300 ${
                    loading
                      ? 'bg-gradient-to-r from-[#7FA77D] to-[#7FA77D] cursor-not-allowed opacity-80'
                      : 'bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] hover:shadow-lg hover:shadow-[#A3C81A]/20 active:shadow-none'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-[#0A0A0A]" />
                      <span className="text-[#0A0A0A] font-semibold">Signing in...</span>
                    </span>
                  ) : (
                    <span className="text-[#0A0A0A] font-semibold">Sign In to Dashboard</span>
                  )}
                </motion.button>
              </div>
            </form>
          </div>

          {/* Footer Note */}
          <div className="px-8 py-4 border-t border-[#3C5E3A] bg-[#0A0A0A]/50">
            <p className="text-center text-sm text-gray-500">
              Secure access to Worldwidevideos07 admin panel
            </p>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={itemVariants}
          className="mt-6 text-center"
        >
          <p className="text-sm text-gray-500">
            Forgot your password?{' '}
            <button className="text-[#A3C81A] hover:text-[#D0E4C9] transition-colors duration-300 font-medium">
              Contact support
            </button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}