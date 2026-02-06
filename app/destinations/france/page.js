'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  Award,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Users
} from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import Link from 'next/link'

export default function FranceDestination() {
  const studyLevels = [
    {
      level: "Undergraduate (Bachelor's/Licence)",
      duration: "3 years",
      description: "Low tuition for EU citizens. Gateway to French culture and art. Engineering and business schools.",
      tuition: "€0 - €5,000/year (public universities)",
      universities: [
        { name: "Sorbonne University", location: "Paris", scholarship: "Sorbonne Scholarships for international students" },
        { name: "Université Paris Cité", location: "Paris", scholarship: "Excellence Scholarships available" },
        { name: "University of Lyon", location: "Lyon", scholarship: "Lyon International scholarships" }
      ]
    },
    {
      level: "Postgraduate (Master's/M2)",
      duration: "2 years",
      description: "Top-ranked business schools and research programs. Erasmus Mundus joint degree options.",
      tuition: "€3,000 - €15,000/year",
      universities: [
        { name: "HEC Paris", location: "Paris", scholarship: "HEC Scholarship programs" },
        { name: "ESSEC Business School", location: "Paris", scholarship: "ESSEC Financial Aid" },
        { name: "INSEAD", location: "Fontainebleau", scholarship: "Partnership scholarships and awards" }
      ]
    },
    {
      level: "College/Vocational (BTS/DUT)",
      duration: "2 years",
      description: "Technical qualifications with strong industry connections. Practical, hands-on training.",
      tuition: "€0 - €3,000/year",
      universities: [
        { name: "Technical Institute Grenoble", location: "Grenoble", scholarship: "Regional scholarships" },
        { name: "Lycée Technique", location: "Multiple locations", scholarship: "Apprenticeship support" },
        { name: "Chamber of Commerce", location: "Multiple locations", scholarship: "Industry-sponsored programs" }
      ]
    }
  ]

  const conferences = [
    {
      name: "Paris International Education Summit",
      date: "July 6-8, 2026",
      location: "Paris, France",
      description: "Connect with French universities and cultural institutions",
      type: "Education Conference"
    },
    {
      name: "European Business & Culture Forum",
      date: "July 14-16, 2026",
      location: "Lyon, France",
      description: "Networking for business students and professionals",
      type: "Business Forum"
    },
    {
      name: "French Arts & Culture Conference",
      date: "July 21-23, 2026",
      location: "Provence, France",
      description: "Explore arts, fashion, culinary programs and cultural opportunities",
      type: "Cultural Conference"
    }
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              🇫🇷 France
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Experience world-class education in the heart of Europe. Art, culture, and academic excellence await.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Study Levels Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Study Levels Available
            </h2>
            <p className="text-lg text-royal-600 max-w-2xl mx-auto">
              Choose from multiple academic levels tailored to your educational background and goals
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {studyLevels.map((level, index) => (
              <motion.div
                key={level.level}
                className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-8 border border-amber-100 hover:shadow-xl transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="w-8 h-8 text-amber-600" />
                  <h3 className="text-2xl font-serif font-bold text-amber-900">{level.level}</h3>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-amber-600 font-semibold">Duration</p>
                    <p className="text-gray-700">{level.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-amber-600 font-semibold">Average Tuition</p>
                    <p className="text-gray-700">{level.tuition}</p>
                  </div>
                  <p className="text-gray-600">{level.description}</p>
                </div>

                <div className="border-t border-amber-200 pt-6">
                  <p className="text-sm font-semibold text-amber-700 mb-4">Top Institutions</p>
                  <div className="space-y-3">
                    {level.universities.map((uni) => (
                      <div key={uni.name} className="bg-white p-3 rounded-lg">
                        <p className="font-medium text-amber-900">{uni.name}</p>
                        <p className="text-xs text-gray-500">{uni.location}</p>
                        <p className="text-xs text-amber-600 mt-1">{uni.scholarship}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conferences & Events Section */}
      <section className="py-24 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Other Travel Purposes
            </span>
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Conferences & Events - July 2026
            </h2>
            <p className="text-lg text-royal-600 max-w-2xl mx-auto">
              Explore France for professional development and cultural networking opportunities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {conferences.map((conf, index) => (
              <motion.div
                key={conf.name}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                  <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full mb-3">
                    {conf.type}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-white">{conf.name}</h3>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Dates</p>
                        <p className="text-gray-600">{conf.date}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Location</p>
                        <p className="text-gray-600">{conf.location}</p>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm">{conf.description}</p>
                  </div>

                  <a href="https://wa.me/233533122929" target="_blank" rel="noopener noreferrer">
                    <button className="w-full mt-6 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-lg hover:shadow-lg transition-all">
                      Learn More
                    </button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why France Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Why Choose France?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "World-renowned business schools and Grande Écoles",
              "Rich cultural heritage and artistic opportunities",
              "Affordable tuition at public universities",
              "Erasmus Mundus joint degree opportunities",
              "Gateway to European education and culture",
              "Work and study opportunities with residence permit"
            ].map((reason, index) => (
              <motion.div
                key={reason}
                className="flex gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CheckCircle2 className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{reason}</p>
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
          >
            <h2 className="text-4xl font-serif font-bold text-white mb-6">
              Ready to Study in France?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">
              Get personalized guidance for your French university applications and student visa process.
            </p>
            
            <motion.button
              className="inline-flex items-center gap-3 px-12 py-4 rounded-full bg-white text-amber-900 font-semibold text-lg shadow-2xl hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Book Your Free Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
