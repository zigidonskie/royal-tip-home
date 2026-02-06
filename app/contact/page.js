'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Calendar, 
  Users,
  MessageCircle
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

// Floating WhatsApp Button Component
function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/233533122929"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center text-white shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 group"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="w-8 h-8" />
      <motion.span 
        className="absolute -top-10 right-0 bg-amber-600 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
      >
        Chat with us
      </motion.span>
    </motion.a>
  )
}

// Consultation Booking Component
function ConsultationBooking() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Easy Scheduling
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
            Book Your Personal Consultation Today
          </h2>
          <p className="text-amber-800/70 max-w-2xl mx-auto leading-relaxed">
            Schedule a free 30-minute consultation with our expert consultants. We'll guide you step by step to studying and working abroad.
          </p>
        </motion.div>

        {/* Calendly Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-amber-100/50 border border-amber-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 px-6 py-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="text-xl font-serif font-bold">Book a Consultation</h3>
                    <p className="text-white/80 text-sm">Select a time that works for you</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center space-x-6 text-white/90 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>30 minutes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>1-on-1 Session</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Placeholder */}
            <div className="p-8 md:p-12">
              <div className="bg-gradient-to-br from-amber-50 via-white to-yellow-50 rounded-2xl p-10 text-center min-h-[300px] flex flex-col items-center justify-center border-2 border-dashed border-amber-200">
                <motion.div 
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center"
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Calendar className="w-10 h-10 text-amber-600" />
                </motion.div>
                <h4 className="text-2xl font-serif font-bold text-amber-900 mb-4">
                  Calendly Integration
                </h4>
                <p className="text-amber-700/70 mb-8 max-w-md mx-auto">
                  Replace this placeholder with your Calendly inline widget code. Users will be able to select available time slots directly on this page.
                </p>
                <motion.button
                  className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => alert('Calendly popup would open here. Add your Calendly URL to enable booking.')}
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-amber-600/70 mb-4">Prefer to schedule directly?</p>
                <a
                  href="https://calendly.com/royaltiphome"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-amber-600 font-medium hover:text-amber-700 transition-colors"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  View All Available Times
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone",
      details: ["+233 53 312 2929"],
      subtitle: "Mon - Sat: 9AM - 6PM"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      details: ["info@royaltiphome.com", "royaltiphome@gmail.com"],
      subtitle: "We respond within 24 hours"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Location",
      details: ["Accra, Ghana"],
      subtitle: "Premier travel consultancy"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Office Hours",
      details: ["Mon - Fri: 9AM - 6PM", "Sat: 10AM - 4PM"],
      subtitle: "Closed on Sundays"
    }
  ]

  const countries = [
    "United Kingdom",
    "United States",
    "Canada",
    "Australia",
    "Germany",
    "Dubai",
    "France",
    "Other"
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Gold/Amber Gradient */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Gold/Amber Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1427504746696-ea5abc71a3f2?w=1920')] bg-cover bg-center opacity-15 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/30 to-amber-800/50"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative icon */}
            <motion.div 
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <motion.span 
              className="inline-block px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium mb-6 border border-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Contact Us
            </motion.span>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Get in Touch with{' '}
              <span className="text-amber-200">Royal Tip Home</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl sm:text-2xl text-amber-100 max-w-3xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Have questions? Our expert consultants are ready to help you start your global journey.
            </motion.p>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center pt-2 bg-white/10 backdrop-blur-sm">
            <motion.div
              className="w-1.5 h-3 bg-white rounded-full"
              animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-100 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-100/40 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-lg">
                  {info.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-amber-900 mb-2">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-royal-700 font-medium">{detail}</p>
                ))}
                <p className="text-amber-600/70 text-sm mt-2">{info.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Send Us a Message
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              Start Your Journey Today
            </h2>
            <p className="text-amber-800/70 max-w-2xl mx-auto">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-3xl shadow-xl shadow-amber-100/40 border border-amber-100 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-8 md:p-10">
              <form className="space-y-6">
                {/* Name Fields */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-amber-900 mb-2">First Name *</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30"
                      placeholder="John" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-900 mb-2">Last Name *</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30"
                      placeholder="Doe" 
                      required
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-amber-900 mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30"
                      placeholder="john@example.com" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-900 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30"
                      placeholder="+233 50 123 4567" 
                    />
                  </div>
                </div>

                {/* Country of Interest */}
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-2">Country of Interest *</label>
                  <select 
                    className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30"
                    required
                  >
                    <option value="">Select a country</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                {/* Service Interest */}
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-2">Service Interest *</label>
                  <select 
                    className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="study">Study Abroad</option>
                    <option value="work">Work Abroad</option>
                    <option value="both">Both</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-2">Message *</label>
                  <textarea 
                    className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50/30 h-32 resize-none"
                    placeholder="Tell us about your goals and how we can help you..."
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                  <ArrowRight className="inline ml-2 w-5 h-5" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Consultation Booking Section */}
      <ConsultationBooking />

      {/* Map Placeholder Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Visit Us
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              Our Location
            </h2>
            <p className="text-amber-800/70 max-w-2xl mx-auto">
              Located in the heart of Accra, Ghana. Schedule a visit to discuss your plans in person.
            </p>
          </motion.div>
          
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-100/40 border border-amber-100 h-96"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Map Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-amber-50 to-yellow-50 flex flex-col items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-4 shadow-lg">
                <MapPin className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-amber-900 mb-2">Accra, Ghana</h3>
              <p className="text-amber-700/70 text-center max-w-md px-4">
                Add your Google Maps embed code here to show your exact location
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      
      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </main>
  )
}

