'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Star, 
  Quote, 
  ArrowLeft, 
  ArrowRight,
  ArrowRight as ArrowRightIcon,
  Award,
  Plane,
  GraduationCap,
  Briefcase
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    country: "Nigeria",
    flag: "🇳🇬",
    program: "MBA, United Kingdom",
    image: "https://images.unsplash.com/photo-1712821125604-4ca6b1f86488?w=400&h=400&fit=crop&crop=face",
    quote: "Royal Tip Home made my dream of studying at a top UK university a reality. Their personalized guidance throughout the visa process was invaluable. I'm now working at a prestigious consulting firm in London, and it all started with their expert advice.",
    rating: 5,
    gradient: "from-amber-400 to-amber-600"
  },
  {
    name: "Fatima Al-Hassan",
    country: "Ghana",
    flag: "🇬🇭",
    program: "Nursing, Canada",
    image: "https://images.unsplash.com/photo-1742473716872-ff82599f90db?w=400&h=400&fit=crop&crop=face",
    quote: "The team at Royal Tip Home supported me every step of the way. From choosing the right nursing program to settling in Toronto, they were always just a call away. I highly recommend their services to anyone considering studying abroad.",
    rating: 5,
    gradient: "from-yellow-400 to-amber-600"
  },
  {
    name: "Chioma Nwosu",
    country: "Nigeria",
    flag: "🇳🇬",
    program: "Computer Science, USA",
    image: "https://images.unsplash.com/photo-1744040866587-e3ac6dcde112?w=400&h=400&fit=crop&crop=face",
    quote: "Transitioning from Nigeria to the US for my master's was daunting, but Royal Tip Home made it seamless. Their scholarship guidance helped me secure partial funding, and their interview preparation was excellent. Forever grateful!",
    rating: 5,
    gradient: "from-orange-400 to-amber-600"
  },
  {
    name: "Amara Diallo",
    country: "Senegal",
    flag: "🇸🇳",
    program: "Hospitality Management, Australia",
    image: "https://images.unsplash.com/photo-1690626785082-248ceab173a2?w=400&h=400&fit=crop&crop=face",
    quote: "I always dreamed of studying in Australia, and Royal Tip Home helped make it happen. Their knowledge of the visa requirements and post-study work rights gave me confidence in my decision. Now I'm living my best life in Melbourne!",
    rating: 5,
    gradient: "from-amber-500 to-yellow-600"
  },
  {
    name: "Philip Twumasi",
    country: "Ghana",
    flag: "🇬🇭",
    program: "Engineering, Oxford",
    image: "https://images.unsplash.com/photo-1639432044599-ec86fbe194fe?w=400&h=400&fit=crop&crop=face",
    quote: "Getting into Oxford University with full scholarship was a dream come true. Royal Tip Home's expertise in scholarship applications and interview preparation made all the difference. Thank you for changing my life!",
    rating: 5,
    gradient: "from-amber-600 to-yellow-500"
  },
  {
    name: "Nkechi Okafor",
    country: "Nigeria",
    flag: "🇳🇬",
    program: "MBA, Dubai",
    image: "https://images.unsplash.com/photo-1664629153252-9eb12c921438?w=400&h=400&fit=crop&crop=face",
    quote: "Dubai has been an incredible experience, both educationally and professionally. Royal Tip Home guided me through the entire process, from university selection to visa approval. Their support was exceptional throughout my journey.",
    rating: 5,
    gradient: "from-amber-400 to-yellow-500"
  }
]

// Testimonial Card Component
function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      className="flex-shrink-0 w-full md:w-[380px] lg:w-[400px] px-4"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-amber-100/40 transition-all duration-500 group">
        {/* Gradient Accent Bar */}
        <div className={`h-2 bg-gradient-to-r ${testimonial.gradient}`}></div>
        
        <div className="p-8">
          {/* Quote Icon */}
          <div className="mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
              <Quote className="w-6 h-6 text-amber-500" />
            </div>
          </div>

          {/* Rating Stars */}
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

          {/* Client Profile */}
          <div className="flex items-center space-x-4 pt-6 border-t border-amber-100">
            <div className="relative">
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={56}
                height={56}
                className="rounded-full object-cover border-2 border-amber-200 shadow-sm"
              />
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                <span className="text-lg">{testimonial.flag}</span>
              </div>
            </div>
            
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
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Gold/Amber Gradient */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        {/* Gold/Amber Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1525921429618-f5170869b628?w=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 to-amber-800/40"></div>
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
                <Award className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <motion.span 
              className="inline-block px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium mb-6 border border-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Success Stories
            </motion.span>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Hear From Our{' '}
              <span className="text-amber-200">Clients</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Real stories from real people who trusted us with their international education and career journey.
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

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2,500+", label: "Students Placed", icon: <GraduationCap className="w-8 h-8" /> },
              { value: "95%", label: "Visa Success", icon: <Star className="w-8 h-8" /> },
              { value: "20+", label: "Countries", icon: <Plane className="w-8 h-8" /> },
              { value: "10+", label: "Years Experience", icon: <Award className="w-8 h-8" /> }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-lg">
                  {stat.icon}
                </div>
                <p className="text-4xl md:text-5xl font-serif font-bold text-amber-600 mb-2">{stat.value}</p>
                <p className="text-royal-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-amber-800/70 max-w-2xl mx-auto">
              Real stories from people who achieved their dreams with our help.
            </p>
          </motion.div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Arrows */}
            <div className="flex justify-center gap-4 mb-8">
              <motion.button
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full bg-white border-2 border-amber-200 flex items-center justify-center text-amber-600 hover:bg-amber-50 hover:border-amber-400 transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className="w-6 h-6" />
              </motion.button>
              <motion.button
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Testimonials Grid */}
            <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-full"
                >
                  <div className="flex flex-wrap justify-center gap-6">
                    {/* Show 2 cards on desktop, 1 on mobile */}
                    <TestimonialCard testimonial={testimonials[currentIndex]} index={0} />
                    {testimonials[(currentIndex + 1) % testimonials.length] && (
                      <TestimonialCard 
                        testimonial={testimonials[(currentIndex + 1) % testimonials.length]} 
                        index={1} 
                      />
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-3 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-amber-500 w-8' 
                      : 'bg-amber-200 hover:bg-amber-400'
                  }`}
                />
              ))}
            </div>
          </div>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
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
                <Briefcase className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied clients who have transformed their lives through international education and career opportunities.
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
                <span>Start Your Journey Today</span>
                <ArrowRightIcon className="w-5 h-5" />
              </motion.button>
            </a>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-amber-100/80">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-300" />
                <span>4.9/5 Client Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <span>Award Winning Service</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

