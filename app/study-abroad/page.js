'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  GraduationCap, 
  BookOpen, 
  Award,
  Globe2,
  CheckCircle2,
  ArrowRight,
  FileText,
  Users,
  Plane,
  Calendar
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'

export default function StudyAbroad() {
  const destinations = [
    {
      country: "United Kingdom",
      flag: "🇬🇧",
      popular: ["University of Oxford", "Imperial College", "UCL"],
      requirements: "IELTS 6.5+, Bachelor's degree",
      tuition: "£15,000 - £35,000/year"
    },
    {
      country: "United States",
      flag: "🇺🇸",
      popular: ["Harvard", "MIT", "Stanford"],
      requirements: "TOEFL 90+, GPA 3.0+",
      tuition: "$25,000 - $50,000/year"
    },
    {
      country: "Canada",
      flag: "🇨🇦",
      popular: ["University of Toronto", "McGill", "UBC"],
      requirements: "IELTS 6.5+, Bachelor's degree",
      tuition: "CAD 15,000 - 30,000/year"
    },
    {
      country: "Australia",
      flag: "🇦🇺",
      popular: ["University of Melbourne", "ANU", "UNSW"],
      requirements: "IELTS 6.5+, Bachelor's degree",
      tuition: "AUD 20,000 - 35,000/year"
    },
    {
      country: "Germany",
      flag: "🇩🇪",
      popular: ["TU Munich", "Heidelberg", "LMU"],
      requirements: "IELTS 6.0+, Bachelor's degree",
      tuition: "Free (public universities)"
    },
    {
      country: "Dubai",
      flag: "🇦🇪",
      popular: ["University of Dubai", "AUD", "Heriot-Watt"],
      requirements: "IELTS 6.0+, Bachelor's degree",
      tuition: "AED 30,000 - 60,000/year"
    }
  ]

  const services = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "University Selection",
      description: "Expert guidance in choosing the right university based on your profile and goals."
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Application Assistance",
      description: "Complete support with application preparation, essays, and documentation."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Scholarship Guidance",
      description: "Identification and application for scholarships and financial aid opportunities."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Visa Support",
      description: "End-to-end visa application assistance with high success rate."
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Pre-Departure Briefing",
      description: "Comprehensive orientation on travel, accommodation, and cultural adaptation."
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Post-Arrival Support",
      description: "Ongoing assistance even after you arrive at your destination."
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Conference Visa",
      description: "Specialized assistance for attending international conferences, seminars, and academic events abroad."
    }
  ]

  const testimonials = [
    {
      name: "Philip Twumasi",
      country: "Studying at Oxford",
      image: "https://images.unsplash.com/photo-1639432044599-ec86fbe194fe?w=100&h=100&fit=crop",
      quote: "Royal Tip Home made my dream of studying at Oxford a reality. Their guidance was invaluable."
    },
    {
      name: "Mavis Boateng",
      country: "Studying at MIT",
      image: "https://images.unsplash.com/photo-1712821125604-4ca6b1f86488?w=100&h=100&fit=crop",
      quote: "From application to visa, every step was smoothly handled. Highly recommend!"
    },
    {
      name: "Maxwell Oduro",
      country: "Studying at Melbourne",
      image: "https://images.unsplash.com/photo-1619452220963-4da4e145aba9?w=100&h=100&fit=crop",
      quote: "The team's expertise in scholarship applications helped me secure full funding."
    }
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-royal-800 to-royal-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920')] bg-cover bg-center opacity-15"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-royal-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span 
            className="inline-block px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Study Abroad Services
          </motion.span>
          
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Turn Your Academic Dreams{' '}
            <span className="text-gradient bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Into Reality
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl text-royal-200 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Expert guidance for undergraduate, graduate, and post-graduate programs at world-renowned universities.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-medium mb-2 block">Our Process</span>
            <h2 className="section-title">Complete Study Abroad Support</h2>
            <p className="section-subtitle mx-auto">
              From choosing your dream university to landing on campus, we're with you every step.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="p-6 rounded-xl bg-royal-50 hover:bg-blue-50 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-royal-900 mb-2">{service.title}</h3>
                <p className="text-royal-600 mb-4">{service.description}</p>
                {service.title === 'Conference Visa' && (
                  <a
                    href="https://wa.me/233533122929"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-20 bg-royal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-medium mb-2 block">Popular Destinations</span>
            <h2 className="section-title">Where Do You Want to Study?</h2>
            <p className="section-subtitle mx-auto">
              Explore top study destinations and find the perfect fit for your academic goals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest, index) => (
              <motion.div
                key={dest.country}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-4xl">{dest.flag}</span>
                    <h3 className="text-xl font-serif font-bold text-royal-900">{dest.country}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-royal-600 text-sm">Top Schools: {dest.popular.join(", ")}</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-royal-600 text-sm">Requirements: {dest.requirements}</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-royal-600 text-sm">Tuition: {dest.tuition}</span>
                    </div>
                  </div>
                  <a href="https://wa.me/233533122929" target="_blank" rel="noopener noreferrer">
                    <motion.button
                      className="mt-4 w-full flex items-center justify-center text-blue-600 font-medium py-2 rounded-lg hover:bg-blue-50 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </motion.button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-medium mb-2 block">Success Stories</span>
            <h2 className="section-title">What Our Students Say</h2>
            <p className="section-subtitle mx-auto">
              Real stories from students who achieved their dreams with our help.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="card p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-royal-900">{testimonial.name}</h4>
                    <p className="text-blue-600 text-sm">{testimonial.country}</p>
                  </div>
                </div>
                <p className="text-royal-600 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}

