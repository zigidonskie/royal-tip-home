'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  ArrowRight,
  GraduationCap,
  Briefcase
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const countries = [
  {
    name: "United States",
    flag: "🇺🇸",
    description: "World-class education with diverse opportunities in STEM, business, and arts.",
    gradient: "from-blue-500 to-blue-700",
    link: "/destinations/united-states"
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    description: "Historic universities, cutting-edge research, and rich cultural heritage.",
    gradient: "from-red-500 to-red-700",
    link: "/destinations/united-kingdom"
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    description: "High quality of life, excellent education system, and welcoming environment.",
    gradient: "from-red-600 to-red-800",
    link: "/destinations/canada"
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    description: "Research excellence, vibrant cities, and amazing lifestyle opportunities.",
    gradient: "from-green-500 to-green-700",
    link: "/destinations/australia"
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    description: "Tuition-free education, strong engineering programs, and central European location.",
    gradient: "from-yellow-500 to-yellow-700",
    link: "/destinations/germany"
  },
  {
    name: "France",
    flag: "🇫🇷",
    description: "Art, fashion, business schools, and world-renowned cuisine and culture.",
    gradient: "from-blue-600 to-blue-800",
    link: "/destinations/france"
  }
]

export default function Destinations() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Gold/Amber Gradient */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Gold/Amber Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920')] bg-cover bg-center opacity-15 mix-blend-overlay"></div>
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
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <motion.span 
              className="inline-block px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium mb-6 border border-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Popular Destinations
            </motion.span>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Explore Countries to{' '}
              <span className="text-amber-200">Study and Work Abroad</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl sm:text-2xl text-amber-100 max-w-3xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Discover top destinations offering world-class education and exciting career opportunities for international students and professionals.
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

      {/* Countries Grid */}
      <section className="py-24 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Top Choices
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              Popular Destinations
            </h2>
            <p className="text-lg text-royal-600 max-w-2xl mx-auto">
              Explore our most sought-after countries for education and career opportunities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country, index) => (
              <motion.div
                key={country.name}
                className="group bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-amber-100/40 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Card Header with Gradient Accent */}
                <div className={`relative h-40 bg-gradient-to-br ${country.gradient} flex items-center justify-center`}>
                  {/* Decorative globe/world pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white rounded-full"></div>
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-2 border-white rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white rounded-full"></div>
                  </div>
                  
                  {/* Flag */}
                  <motion.div
                    className="text-7xl relative z-10"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {country.flag}
                  </motion.div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-serif font-bold text-amber-900 mb-3">
                    {country.name}
                  </h3>
                  <p className="text-royal-600 leading-relaxed mb-6">
                    {country.description}
                  </p>

                  {/* Card Footer with Study/Work Icons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-amber-600">
                        <GraduationCap className="w-4 h-4" />
                        <span className="text-sm font-medium">Study</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-600">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-sm font-medium">Work</span>
                      </div>
                    </div>

                    <Link href={country.link}>
                      <motion.button
                        className="flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium hover:bg-amber-200 transition-colors"
                        whileHover={{ x: 3 }}
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Decorative icon */}
            <motion.div 
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MapPin className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Check country requirements and book your consultation today. Our experts will guide you through every step.
            </p>
            
            <a href="https://calendly.com/royaltiphome" target="_blank" rel="noopener noreferrer">
              <motion.button
                className="inline-flex items-center gap-3 px-12 py-4 rounded-full bg-white text-amber-900 font-semibold text-lg shadow-2xl hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>See Requirements & Book Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

