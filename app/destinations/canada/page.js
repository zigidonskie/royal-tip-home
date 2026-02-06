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

export default function CanadaDestination() {
  const studyLevels = [
    {
      level: "Undergraduate (Bachelor's)",
      duration: "4 years",
      description: "Welcoming environment for international students with co-op programs and internships.",
      tuition: "CAD $15,000 - $30,000/year",
      universities: [
        { name: "University of Toronto", location: "Toronto", scholarship: "International Student Scholarships (up to CAD $15,000)" },
        { name: "University of British Columbia", location: "Vancouver", scholarship: "International Scholar Award & Entrance Scholarship" },
        { name: "McMaster University", location: "Hamilton", scholarship: "International Student Scholarships available" }
      ]
    },
    {
      level: "Postgraduate (Master's)",
      duration: "1-2 years",
      description: "Research-intensive programs with strong industry partnerships and funding opportunities.",
      tuition: "CAD $12,000 - $28,000/year",
      universities: [
        { name: "University of Waterloo", location: "Waterloo", scholarship: "Graduate Student Scholarships & Awards" },
        { name: "McGill University", location: "Montreal", scholarship: "Graduate Excellence Awards" },
        { name: "University of Alberta", location: "Edmonton", scholarship: "International Tuition Scholarships" }
      ]
    },
    {
      level: "College/Vocational (Diploma/Certificate)",
      duration: "1-3 years",
      description: "Practical skills training with excellent job placement rates. Pathway to permanent residency.",
      tuition: "CAD $8,000 - $18,000/year",
      universities: [
        { name: "George Brown College", location: "Toronto", scholarship: "International Scholarships (CAD $2,000-$5,000)" },
        { name: "Seneca Polytechnic", location: "Toronto", scholarship: "Entrance Scholarships for International Students" },
        { name: "BCIT", location: "Vancouver", scholarship: "International Student Scholarships" }
      ]
    }
  ]

  const conferences = [
    {
      name: "Canadian Education & Immigration Summit",
      date: "July 10-12, 2026",
      location: "Toronto, Canada",
      description: "Connect with Canadian universities and immigration experts",
      type: "Education Conference"
    },
    {
      name: "International Student Experience Canada",
      date: "July 18-20, 2026",
      location: "Vancouver, Canada",
      description: "Networking event showcasing Canadian educational opportunities",
      type: "Networking Event"
    },
    {
      name: "Canada Skills & Career Fair",
      date: "July 25-27, 2026",
      location: "Montreal, Canada",
      description: "Explore career pathways and meet Canadian employers",
      type: "Career Fair"
    }
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-500 to-red-700">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              🇨🇦 Canada
            </h1>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Experience world-class education in a multicultural, welcoming environment. Gateway to North American opportunities.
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
                  <p className="text-sm font-semibold text-amber-700 mb-4">Top Universities</p>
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
              Explore Canada for professional development and networking opportunities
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
                <div className="bg-gradient-to-r from-red-600 to-red-700 p-6">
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

      {/* Why Canada Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Why Choose Canada?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "High quality education at competitive tuition rates",
              "Path to permanent residency after graduation",
              "Safe, multicultural, and welcoming environment",
              "Co-op and internship opportunities integrated into programs",
              "Post-graduation work permit (up to 3 years)",
              "Excellent quality of life and natural beauty"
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
              Ready to Study in Canada?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">
              Get personalized guidance for your Canadian university applications and study permit process.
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
