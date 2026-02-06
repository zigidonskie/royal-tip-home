'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Script from 'next/script'
import {
  GraduationCap, 
  Briefcase, 
  Globe2, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  CheckCircle2,
  Star,
  ChevronDown,
  Menu,
  X,
  Shield,
  Lock,
  Globe,
  Heart,
  Quote,
  Calendar,
  Clock,
  Users,
  Award,
  Handshake,
  Eye,
  Sparkles
} from 'lucide-react'

// Calendly popup function
const openCalendly = () => {
  if (typeof window !== 'undefined' && window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/royaltiphome/30min?hide_gdpr_banner=1&background_color=fef9f3&text_color=1f2937&primary_color=d97706'
    });
  } else {
    // Fallback: open directly in new tab
    window.open('https://calendly.com/royaltiphome/30min', '_blank');
  }
}

// Navigation Component
function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '/about' },
    { name: 'Study Abroad', href: '/study-abroad' },
    { name: 'Work Abroad', href: '/work-abroad' },
    { name: 'Countries', href: '/destinations' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <img 
              src="/logo/royal-tip-home-logo.svg" 
              alt="Royal Tip Home" 
              className="h-32 w-32"
            />
            <span className="ml-3 text-xl font-serif font-bold text-amber-900">
              Royal Tip Home
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={link.href}
                  className="text-royal-700 hover:text-gold-600 font-medium transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="https://calendly.com/royaltiphome/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full 
                       hover:from-amber-600 hover:to-amber-700 transition-all duration-300 
                       shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Consultation
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-2 text-royal-700 hover:text-gold-600 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <motion.a
                href="https://calendly.com/royaltiphome/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full mt-4"
                onClick={() => setIsOpen(false)}
              >
                Book Consultation
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

// Hero Section
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with soft gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-gold-50">
        {/* Decorative blurred circles */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-amber-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gold-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-amber-100/40 rounded-full blur-3xl"></div>
      </div>

      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=1920"
          alt="Travel background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/30 to-white/60"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/70 backdrop-blur-md text-amber-600 rounded-full text-sm font-medium mb-10 shadow-sm"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
            Ghana's Trusted Travel Consultancy
          </motion.div>
          
          {/* Main Headline - Playfair Display */}
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium text-amber-900 mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Your Royal Path to{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
                Studying & Working Abroad
              </span>
              {/* Decorative underline */}
              <svg
                className="absolute -bottom-3 left-0 w-full"
                viewBox="0 0 200 15"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,10 Q50,15 100,10 T200,10"
                  fill="none"
                  stroke="url(#hero-underline)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 1.2 }}
                />
                <defs>
                  <linearGradient id="hero-underline" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d97706" stopOpacity="0" />
                    <stop offset="50%" stopColor="#d97706" />
                    <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h1>
          
          {/* Subheading - Inter font */}
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-amber-800/75 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            We guide ambitious individuals from Ghana to global opportunities through trusted study and work abroad consulting.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
{/* Primary CTA - Soft Gold */}
            <motion.a
              href="https://calendly.com/royaltiphome/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-medium rounded-full shadow-lg shadow-amber-200 overflow-hidden inline-flex items-center"
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(245, 158, 11, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Book a Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.a>
            
            {/* Secondary CTA - Outlined */}
            <motion.button
              className="group px-10 py-4 border-2 border-amber-300 text-amber-700 font-medium rounded-full hover:bg-white/80 transition-all duration-300"
              whileHover={{ scale: 1.05, borderColor: "#fbbf24", backgroundColor: "rgba(255,255,255,0.5)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                Explore Destinations
                <Globe2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </span>
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="flex flex-wrap justify-center gap-8 mt-14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {[
              { value: "10+", label: "Years Experience" },
              { value: "2,500+", label: "Students Placed" },
              { value: "95%", label: "Visa Success" },
              { value: "20+", label: "Partner Countries" }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-serif font-semibold text-amber-900">{stat.value}</p>
                <p className="text-sm text-amber-600/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-8 h-12 border-2 border-amber-300 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-amber-400 rounded-full"
            animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

// Services Overview
function ServicesOverview() {
  const services = [
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Study Abroad",
      description: "Expert guidance for undergraduate, graduate, and post-graduate programs worldwide.",
      features: ["University Selection", "Application Assistance", "Visa Guidance", "Scholarship Support"],
      color: "from-amber-400 to-yellow-500",
      href: "/study-abroad"
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "Work Abroad",
      description: "Secure international job opportunities with our comprehensive work abroad services.",
      features: ["Job Placement", "Work Visa Assistance", "Career Counseling", "Interview Preparation"],
      color: "from-gold-400 to-gold-600",
      href: "/work-abroad"
    },
    {
      icon: <Globe2 className="w-12 h-12" />,
      title: "Country Guidance",
      description: "Detailed insights into top destinations for education and career opportunities.",
      features: ["UK, USA, Canada", "Australia, Germany", "Dubai, Singapore", "And Many More"],
      color: "from-amber-500 to-yellow-500",
      href: "/destinations"
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      title: "Conference Visa",
      description: "Specialized assistance for attending international conferences, seminars, and academic events abroad.",
      features: ["Conference Selection", "Visa Processing", "Travel Planning", "Document Support"],
      color: "from-amber-600 to-yellow-600",
      href: "/conference-visa"
    }
  ]

  return (
    <section className="soft-spacing bg-gradient-to-br from-white via-royal-50/30 to-gold-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-6 py-2 bg-gold-500/10 text-gold-600 font-medium rounded-full text-sm mb-4">Our Services</span>
          <h2 className="section-title">Comprehensive Travel Solutions</h2>
          <p className="section-subtitle mx-auto">
            From initial consultation to arrival at your destination, we guide you every step of the way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card group elegant-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="p-10">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-royal-900 mb-6">{service.title}</h3>
                <p className="text-royal-600 mb-8 leading-relaxed">{service.description}</p>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-royal-700">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 mr-4 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="flex items-center text-gold-600 font-medium group-hover:text-gold-700 transition-colors duration-300"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Countries Section
function Countries() {
  const countries = [
    {
      name: "United Kingdom",
      flag: "🇬🇧",
      programs: "200+ Universities",
      description: "World-class education with rich cultural heritage",
      gradient: "from-amber-400 via-yellow-500 to-amber-500",
      bgColor: "bg-gradient-to-br from-amber-50 to-yellow-50",
      features: ["Oxford & Cambridge", "Work while studying", "Post-study work visa"]
    },
    {
      name: "United States",
      flag: "🇺🇸",
      programs: "300+ Universities",
      description: "Innovation hub with diverse opportunities",
      gradient: "from-amber-500 via-yellow-500 to-amber-600",
      bgColor: "bg-gradient-to-br from-amber-50/50 to-yellow-50/50",
      features: ["STEM excellence", "OPT work program", "Global networking"]
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      programs: "150+ Universities",
      description: "Safe, welcoming environment for international students",
      gradient: "from-amber-400 via-yellow-400 to-amber-500",
      bgColor: "bg-gradient-to-br from-yellow-50 to-amber-50",
      features: ["Affordable education", "Path to PR", "Multicultural society"]
    },
    {
      name: "Australia",
      flag: "🇦🇺",
      programs: "120+ Universities",
      description: "High quality of life with excellent education",
      gradient: "from-amber-500 via-yellow-500 to-amber-500",
      bgColor: "bg-gradient-to-br from-amber-50 to-yellow-50",
      features: ["Research excellence", "Post-study work rights", "Beautiful lifestyle"]
    },
    {
      name: "Germany",
      flag: "🇩🇪",
      programs: "100+ Universities",
      description: "Free or low-cost education with strong economy",
      gradient: "from-yellow-400 via-amber-400 to-yellow-500",
      bgColor: "bg-gradient-to-br from-yellow-50 to-amber-50/50",
      features: ["Tuition-free universities", "Job seeker visa", "Engineering powerhouse"]
    },
    {
      name: "Dubai",
      flag: "🇦🇪",
      programs: "50+ Institutions",
      description: "Modern Middle East hub with tax advantages",
      gradient: "from-amber-500 via-yellow-500 to-amber-600",
      bgColor: "bg-gradient-to-br from-amber-50/50 to-yellow-50",
      features: ["Tax-free income", "Business opportunities", "Luxury lifestyle"]
    },
  ]

  return (
    <section id="countries" className="soft-spacing bg-gradient-to-br from-royal-50 via-white to-gold-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-6 py-2 bg-gold-500/10 text-gold-600 font-medium rounded-full text-sm mb-4">Global Destinations</span>
          <h2 className="section-title">Your Gateway to World-Class Education</h2>
          <p className="section-subtitle mx-auto">
            Discover premier destinations offering exceptional study and work opportunities across the globe.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              className={`${country.bgColor} rounded-3xl p-8 cursor-pointer group elegant-hover border border-white/50 backdrop-blur-sm`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              {/* Header with Flag and Title */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${country.gradient} flex items-center justify-center shadow-lg`}>
                  <span className="text-3xl">{country.flag}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-royal-900 mb-1">{country.name}</h3>
                  <p className="text-royal-600 font-medium">{country.programs}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-royal-700 mb-6 leading-relaxed">{country.description}</p>

              {/* Features */}
              <div className="space-y-3 mb-8">
                {country.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${country.gradient}`}></div>
                    <span className="text-royal-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                className="flex items-center justify-between"
                whileHover={{ x: 5 }}
              >
                <span className="text-gold-600 font-medium group-hover:text-gold-700">Explore Opportunities</span>
                <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${country.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-royal-600 mb-6 text-lg">Not sure which country is right for you?</p>
          <motion.a
            href="https://calendly.com/royaltiphome/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Personalized Guidance
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

// Why Choose Us - Trust-Focused Section
function WhyChooseUs() {
  const features = [
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Personalized Guidance",
      tagline: "Your Dreams, Our Focus",
      description: "We take time to understand your unique aspirations and craft a customized roadmap tailored specifically to your goals, circumstances, and potential."
    },
    {
      icon: <Lock className="w-10 h-10" />,
      title: "Confidential Consultations",
      tagline: "Your Privacy Matters",
      description: "Every conversation and document is handled with the utmost discretion and professional integrity. Your trust is our most valuable asset."
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Global Experience",
      tagline: "Worldwide Connections",
      description: "With direct partnerships across 20+ countries, we offer insider knowledge and genuine connections to institutions and opportunities worldwide."
    },
    {
      icon: <Eye className="w-10 h-10" />,
      title: "Transparent Process",
      tagline: "No Hidden Surprises",
      description: "We believe in clear communication at every step. You'll always know what to expect, with no hidden fees or unexpected complications."
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Client-Centered Approach",
      tagline: "You Come First",
      description: "Your success is our success. We provide supportive, caring guidance throughout your entire journey—from first consultation to arrival at your destination."
    },
    {
      icon: <Handshake className="w-10 h-10" />,
      title: "Proven Results",
      tagline: "95%+ Success Rate",
      description: "Our track record speaks for itself. Thousands of successful placements and glowing testimonials reflect our commitment to excellence."
    }
  ]

  const trustBadges = [
    { icon: <Award className="w-6 h-6" />, text: "Certified Consultancy" },
    { icon: <Shield className="w-6 h-6" />, text: "Secure Process" },
    { icon: <Heart className="w-6 h-6" />, text: "Client-First" }
  ]

  return (
    <section id="why-us" className="py-32 bg-gradient-to-br from-amber-50 via-white to-gold-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-6 py-2 bg-gold-500/10 text-gold-600 font-medium rounded-full text-sm mb-6">Why Choose Royal Tip Home</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-amber-900 mb-6">
            Trust the Journey to <span className="text-amber-600">Experts Who Care</span>
          </h2>
          <p className="text-xl text-amber-800/70 max-w-3xl mx-auto leading-relaxed font-light">
            We understand that pursuing education or work abroad is a significant life decision. 
            That's why we approach every client relationship with care, integrity, and genuine commitment to your success.
          </p>
        </motion.div>

        {/* Features Grid - Elegant 2x3 Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative bg-white rounded-3xl p-8 shadow-lg shadow-amber-100/30 border border-amber-50 hover:shadow-xl hover:shadow-amber-100/40 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              {/* Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-yellow-500 to-gold-500 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Icon */}
              <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-amber-100 to-gold-100 flex items-center justify-center text-amber-600 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                {feature.icon}
              </div>

              {/* Tagline */}
              <p className="text-xs font-medium text-gold-600 uppercase tracking-wider mb-2">{feature.tagline}</p>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-amber-900 mb-3">{feature.title}</h3>

              {/* Description */}
              <p className="text-amber-800/70 leading-relaxed font-light">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl border border-amber-100 p-8">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 text-amber-700"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-gold-100 flex items-center justify-center text-amber-600">
                    {badge.icon}
                  </div>
                  <span className="font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="mt-12 grid md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          {[
            { value: "10+", label: "Years of Experience", sublabel: "Trusted Since 2014" },
            { value: "2,500+", label: "Successful Placements", sublabel: "Dreams Fulfilled" },
            { value: "95%", label: "Visa Success Rate", sublabel: "Industry-Leading" },
            { value: "20+", label: "Partner Countries", sublabel: "Global Network" }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-md shadow-amber-50 border border-amber-50"
            >
              <p className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-2">{stat.value}</p>
              <p className="text-amber-800 font-medium mb-1">{stat.label}</p>
              <p className="text-xs text-amber-500/70">{stat.sublabel}</p>
            </div>
          ))}
        </motion.div>

        {/* Promise Statement */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          <div className="bg-gradient-to-r from-amber-400 via-yellow-500 to-gold-500 rounded-3xl p-1">
            <div className="bg-white rounded-[22px] p-8 md:p-10">
              <p className="text-2xl md:text-3xl font-serif font-medium text-amber-900 mb-4">
                "Your dreams deserve more than a service—they deserve a partnership built on trust, expertise, and genuine care."
              </p>
              <p className="text-amber-600 font-medium">— The Royal Tip Home Team</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Adaeze Okonkwo",
      country: "Nigeria",
      flag: "🇳🇬",
      program: "MBA, United Kingdom",
      quote: "Royal Tip Home made my dream of studying at a top UK university a reality. Their personalized guidance throughout the visa process was invaluable. I'm now working at a prestigious consulting firm in London, and it all started with their expert advice.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Fatima Al-Hassan",
      country: "Ghana",
      flag: "🇬🇭",
      program: "Nursing, Canada",
      quote: "The team at Royal Tip Home supported me every step of the way. From choosing the right nursing program to settling in Toronto, they were always just a call away. I highly recommend their services to anyone considering studying abroad.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Chioma Nwosu",
      country: "Nigeria",
      flag: "🇳🇬",
      program: "Computer Science, USA",
      quote: "Transitioning from Nigeria to the US for my master's was daunting, but Royal Tip Home made it seamless. Their scholarship guidance helped me secure partial funding, and their interview preparation was excellent. Forever grateful!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Amara Diallo",
      country: "Senegal",
      flag: "🇸🇳",
      program: "Hospitality Management, Australia",
      quote: "I always dreamed of studying in Australia, and Royal Tip Home helped make it happen. Their knowledge of the visa requirements and post-study work rights gave me confidence in my decision. Now I'm living my best life in Melbourne!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-amber-50 via-white to-gold-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-6 py-2 bg-gold-500/10 text-gold-600 font-medium rounded-full text-sm mb-4">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-amber-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-amber-800/70 max-w-3xl mx-auto leading-relaxed font-light">
            Real stories from real people who trusted us with their international education journey.
          </p>
        </motion.div>

        {/* Testimonials Carousel - Swipe on Mobile, Grid on Desktop */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 pb-6 lg:pb-0 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="flex-shrink-0 w-72 lg:w-auto snap-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <div className="h-full bg-white rounded-2xl p-8 shadow-lg shadow-amber-100/50 border border-amber-50 hover:shadow-xl hover:shadow-amber-100/60 transition-all duration-500 group">
                {/* Quote Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-gold-100 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform duration-500">
                    <Quote className="w-6 h-6" />
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-royal-700 leading-relaxed mb-6 italic font-light">
                  "{testimonial.quote}"
                </p>

                {/* Profile */}
                <div className="flex items-center space-x-4 pt-6 border-t border-amber-50">
                  {/* Avatar */}
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-gold-200 shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                      <span className="text-lg">{testimonial.flag}</span>
                    </div>
                  </div>
                  
                  {/* Info */}
                  <div>
                    <h4 className="font-serif font-semibold text-amber-900 text-lg leading-tight">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-amber-600/70 font-medium">
                      {testimonial.country}
                    </p>
                    <p className="text-xs text-amber-500/60 mt-0.5">
                      {testimonial.program}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Dots (Desktop Only) */}
        <motion.div
          className="hidden lg:flex justify-center gap-3 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          {testimonials.map((_, index) => (
            <div
              key={index}
              className="w-2.5 h-2.5 rounded-full bg-amber-200 hover:bg-gold-500 transition-colors duration-300 cursor-pointer"
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-amber-700 mb-6 text-lg font-light">
            Ready to create your own success story?
          </p>
          <motion.a
            href="https://calendly.com/royaltiphome/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Journey
          </motion.a>
        </motion.div>
      </div>

      {/* Custom Scrollbar Hide Styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}

// Consultation Booking Section
function ConsultationBooking() {
  return (
    <section className="py-24 bg-gradient-to-br from-white via-amber-50/30 to-gold-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-amber-900 mb-6">
            Book Your Personal Consultation Today
          </h2>
          <p className="text-xl text-amber-800/70 max-w-3xl mx-auto leading-relaxed font-light mb-4">
            We guide you step by step to studying and working abroad
          </p>
        </motion.div>

        {/* Calendly Inline Widget */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-amber-100/50 border border-amber-50 overflow-hidden">
            {/* Calendly Header */}
            <div className="bg-gradient-to-r from-amber-400 via-yellow-500 to-gold-500 px-8 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="text-xl font-serif font-bold">Book Your Free Consultation</h3>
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

            {/* Calendly Inline Embed */}
            <div className="p-6">
              <div 
                className="calendly-inline-widget" 
                data-url="https://calendly.com/royaltiphome/30min?hide_gdpr_banner=1&background_color=fef9f3&text_color=1f2937&primary_color=d97706" 
                style={{ minWidth: '320px', height: '700px' }}
              />
            </div>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          className="mt-12 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {[
            {
              icon: <Users className="w-8 h-8" />,
              title: "Expert Guidance",
              description: "Speak with experienced consultants who know the ins and outs of international education"
            },
            {
              icon: <Clock className="w-8 h-8" />,
              title: "No Commitment",
              description: "Free initial consultation with no obligation. Learn about your options risk-free"
            },
            {
              icon: <Calendar className="w-8 h-8" />,
              title: "Flexible Scheduling",
              description: "Choose a time that works for you. We offer slots throughout the week"
            }
          ].map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-lg shadow-amber-50 border border-amber-50"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-100 to-gold-100 flex items-center justify-center text-amber-600">
                {benefit.icon}
              </div>
              <h4 className="text-lg font-serif font-bold text-amber-900 mb-2">{benefit.title}</h4>
              <p className="text-amber-700/70 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// CTA Section
function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-royal-900 via-royal-800 to-royal-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Ready to Start Your Global Journey?
          </h2>
          <p className="text-xl text-royal-200 mb-8">
            Book a free consultation with our expert consultants today and take the first step towards your dreams.
          </p>
          <motion.a
            href="https://calendly.com/royaltiphome/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Free Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  return (
    <section id="contact" className="py-20 bg-royal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-600 font-medium mb-2 block">Get in Touch</span>
            <h2 className="section-title">Start Your Journey Today</h2>
            <p className="text-royal-600 mb-8 text-lg">
              Have questions? Our team is here to help you with any inquiries about studying or working abroad.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center text-gold-600 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-royal-900 mb-1">Phone</h3>
                  <p className="text-royal-600">+233 20 123 4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center text-gold-600 flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-royal-900 mb-1">Email</h3>
                  <p className="text-royal-600">info@royaltiphome.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center text-gold-600 flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-royal-900 mb-1">Location</h3>
                  <p className="text-royal-600">Accra, Ghana</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-serif font-bold text-royal-900 mb-6">Book a Consultation</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-royal-700 mb-2">First Name</label>
                    <input type="text" className="input-field" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-royal-700 mb-2">Last Name</label>
                    <input type="text" className="input-field" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-royal-700 mb-2">Email Address</label>
                  <input type="email" className="input-field" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-royal-700 mb-2">Service Interest</label>
                  <select className="input-field">
                    <option>Study Abroad</option>
                    <option>Work Abroad</option>
                    <option>Both</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-royal-700 mb-2">Message</label>
                  <textarea className="input-field h-32 resize-none" placeholder="Tell us about your goals..."></textarea>
                </div>

                <motion.a
                  href="https://calendly.com/royaltiphome/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Consultation
                </motion.a>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-royal-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-700 rounded-full flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">R</span>
              </div>
              <span className="ml-3 text-xl font-serif font-bold">Royal Tip Home</span>
            </div>
            <p className="text-royal-300 mb-6">
              Ghana's premier travel consultancy helping dreams take flight worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
          <h4 className="font-serif font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3 text-royal-300">
              <li><a href="/study-abroad" className="hover:text-gold-400 transition-colors">Study Abroad</a></li>
              <li><a href="/work-abroad" className="hover:text-gold-400 transition-colors">Work Abroad</a></li>
              <li><a href="/destinations" className="hover:text-gold-400 transition-colors">Countries</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Consultation</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-serif font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3 text-royal-300">
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#why-us" className="hover:text-gold-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Careers</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-serif font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-royal-300">
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-gold-500" />
                +233 20 123 4567
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-gold-500" />
                info@royaltiphome.com
              </li>
              <li className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-gold-500" />
                Accra, Ghana
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-royal-800 mt-12 pt-8 text-center text-royal-400">
          <p>&copy; 2024 Royal Tip Home. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ServicesOverview />
      <Countries />
      <WhyChooseUs />
      <Testimonials />
      <ConsultationBooking />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}

