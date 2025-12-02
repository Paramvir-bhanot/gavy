'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/UI/Navbar';
import { Mail, Phone, MapPin, Send, Clock, Youtube, Instagram, MessageCircle, User, CheckCircle, AlertCircle } from 'lucide-react';

const channelData = {
  channelName: "worldwidevideos07",
  ownerName: "Gavy",
  socialLinks: {
    youtube: "https://youtube.com/@worldwidevideos07",
    instagram: "https://instagram.com/gavy_huni_07"
  },
  contactInfo: {
    email: "gavy@worldwidevideos07.com",
    location: "United Arab Emirates",
    responseTime: "Within 24-48 hours",
    businessHours: "Mon - Fri: 9:00 AM - 6:00 PM (GST)"
  }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formRef = useRef();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would typically send the data to your backend
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
      y: -5,
      transition: {
        duration: 0.3
      }
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Me",
      value: channelData.contactInfo.email,
      link: `mailto:${channelData.contactInfo.email}`,
      description: "Send me an email directly"
    },
    {
      icon: Youtube,
      title: "YouTube",
      value: "@worldwidevideos07",
      link: channelData.socialLinks.youtube,
      description: "Comment on my videos"
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: "@gavy_huni_07",
      link: channelData.socialLinks.instagram,
      description: "DM me on Instagram"
    },
    {
      icon: MapPin,
      title: "Location",
      value: channelData.contactInfo.location,
      description: "Based in United Arab Emirates"
    }
  ];

  const faqItems = [
    {
      question: "How long does it take to get a response?",
      answer: "I typically respond to all messages within 24-48 hours during business days."
    },
    {
      question: "Do you collaborate with other creators?",
      answer: "Yes! I'm always open to collaborations. Please reach out with your ideas via email."
    },
    {
      question: "Can I suggest video ideas?",
      answer: "Absolutely! I love hearing from my subscribers. Feel free to share your ideas through any contact method."
    },
    {
      question: "Do you offer business inquiries?",
      answer: "Yes, for business inquiries please use the contact form and select 'Business' as the subject."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#D0E4C9] via-[#7FA77D] to-[#A3C81A] bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-[#A4C81A] max-w-3xl mx-auto">
              Let's connect! I'd love to hear from you
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Whether you have questions, collaboration ideas, or just want to say hello, 
            I'm here to connect with you. Choose your preferred way to reach out below.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-16 px-4 bg-[#1A1A1A]">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#A4C81A]"
          >
            Ways to Connect
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => {
              const hasLink = typeof method.link === 'string' && method.link.length > 0;
              const isHttp = hasLink && method.link.startsWith('http');
              const CardContent = (
                <>
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] rounded-full group-hover:scale-110 transition-transform duration-300">
                      <method.icon size={24} className="text-[#0A0A0A]" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F5F5] mb-2 group-hover:text-[#A3C81A] transition-colors duration-300">
                    {method.title}
                  </h3>
                  <p className="text-[#A3C81A] font-medium mb-2">{method.value}</p>
                  <p className="text-sm text-gray-400">{method.description}</p>
                </>
              );
              return hasLink ? (
                <motion.a
                  key={method.title}
                  href={method.link}
                  target={isHttp ? '_blank' : '_self'}
                  rel={isHttp ? 'noopener noreferrer' : ''}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#0A0A0A] rounded-2xl p-6 border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300 group cursor-pointer text-center"
                >
                  {CardContent}
                </motion.a>
              ) : (
                <motion.div
                  key={method.title}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#0A0A0A] rounded-2xl p-6 border border-[#3C5E3A] transition-all duration-300 group text-center opacity-80 cursor-default"
                >
                  {CardContent}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#3C5E3A]"
            >
              <h2 className="text-3xl font-bold mb-6 text-[#A4C81A]">Send a Message</h2>
              <p className="text-gray-300 mb-8">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg pl-12 pr-4 py-3 text-[#F5F5F5] placeholder-gray-500 focus:outline-none focus:border-[#A3C81A] focus:ring-1 focus:ring-[#A3C81A] transition-colors duration-300"
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg pl-12 pr-4 py-3 text-[#F5F5F5] placeholder-gray-500 focus:outline-none focus:border-[#A3C81A] focus:ring-1 focus:ring-[#A3C81A] transition-colors duration-300"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg px-4 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#A3C81A] focus:ring-1 focus:ring-[#A3C81A] transition-colors duration-300"
                  >
                    <option value="">Select a subject</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="business">Business Inquiry</option>
                    <option value="suggestion">Video Suggestion</option>
                    <option value="support">Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-3 top-3 text-gray-400" size={20} />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full bg-[#0A0A0A] border border-[#3C5E3A] rounded-lg pl-12 pr-4 py-3 text-[#F5F5F5] placeholder-gray-500 focus:outline-none focus:border-[#A3C81A] focus:ring-1 focus:ring-[#A3C81A] transition-colors duration-300 resize-none"
                      placeholder="Tell me about your inquiry..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="w-full bg-gradient-to-r from-[#7FA77D] to-[#A3C81A] text-[#0A0A0A] font-bold py-4 rounded-lg flex items-center justify-center space-x-3 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#A3C81A]/20"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 text-[#A3C81A] bg-[#0A0A0A] p-4 rounded-lg border border-[#3C5E3A]"
                  >
                    <CheckCircle size={20} />
                    <span>Message sent successfully! I'll get back to you soon.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 text-red-400 bg-[#0A0A0A] p-4 rounded-lg border border-red-800"
                  >
                    <AlertCircle size={20} />
                    <span>Something went wrong. Please try again.</span>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact Information & FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Response Info */}
              <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#3C5E3A]">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="text-[#A3C81A]" size={24} />
                  <h3 className="text-xl font-bold text-[#F5F5F5]">Response Time</h3>
                </div>
                <p className="text-gray-300 mb-2">
                  <span className="text-[#A3C81A] font-semibold">{channelData.contactInfo.responseTime}</span>
                </p>
                <p className="text-sm text-gray-400">{channelData.contactInfo.businessHours}</p>
              </div>

              {/* FAQ Section */}
              <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#3C5E3A]">
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqItems.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="border-b border-[#3C5E3A] pb-4 last:border-b-0 last:pb-0"
                    >
                      <h4 className="font-semibold text-[#A4C81A] mb-2">{faq.question}</h4>
                      <p className="text-gray-300 text-sm">{faq.answer}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick Social Links */}
              <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#3C5E3A] text-center">
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-4">Follow Me</h3>
                <p className="text-gray-300 mb-4">Stay updated with my latest content</p>
                <div className="flex justify-center space-x-4">
                  <motion.a
                    href={channelData.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, color: "#A3C81A" }}
                    className="p-3 bg-[#0A0A0A] rounded-full border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300"
                  >
                    <Youtube size={24} />
                  </motion.a>
                  <motion.a
                    href={channelData.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, color: "#A3C81A" }}
                    className="p-3 bg-[#0A0A0A] rounded-full border border-[#3C5E3A] hover:border-[#A3C81A] transition-all duration-300"
                  >
                    <Instagram size={24} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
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
            Let's Create Something Amazing Together
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether it's a collaboration, business opportunity, or just a friendly chat, 
            I'm excited to hear from you and explore new possibilities.
          </p>
          <motion.a
            href="#form"
            onClick={(e) => {
              e.preventDefault();
              formRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 bg-[#A3C81A] text-[#0A0A0A] font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#A3C81A]/30"
          >
            <Send size={20} />
            <span>Send a Message</span>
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