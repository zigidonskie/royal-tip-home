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

export default function GermanyDestination() {
  const studyLevels = [
    {
      level: "Undergraduate (Bachelor's)",
      duration: "3-4 years",
      description: "No tuition fees at most public universities. Strong STEM and engineering programs.",
      tuition: "Free at public universities (€0 - €3,000/year)",
      universities: [
        { name: "Technical University of Munich (TUM)", location: "Munich", scholarship: "TUM scholarship program with living expenses" },
        { name: "University of Heidelberg", location: "Heidelberg", scholarship: "Excellence Scholarship Program" },
        { name: "University of Berlin (TU Berlin)", location: "Berlin", scholarship: "Berlin scholarship for international students" }
      ]
    },
    {
      level: "Postgraduate (Master's)",
      duration: "2 years",
      description: "World-leading research with no tuition. Networking with global companies.",
      tuition: "Free at public universities (€0 - €3,000/year)",
      universities: [
        { name: "University of Bonn", location: "Bonn", scholarship: "DAAD Scholarships" },
        { name: "University of Hamburg", location: "Hamburg", scholarship: "Hamburg Scholarships" },
        { name: "RWTH Aachen University", location: "Aachen", scholarship: "Excellence Scholarship" }
      ]
    },
    {
      level: "College/Vocational (Ausbildung/Diploma)",
      duration: "2-3.5 years",
      description: "Practical apprenticeship programs. High employment rates with top employers.",
      tuition: "Free or minimal fees (€0 - €2,000/year)",
      universities: [
        { name: "IHK Berlin", location: "Berlin", scholarship: "Apprenticeship support programs" },
        { name: "Chamber of Commerce", location: "Multiple locations", scholarship: "Sponsored apprenticeships" },
        { name: "Trade Association Schools", location: "Multiple locations", scholarship: "Industry-sponsored programs" }
      ]
    }
  ]

  const conferences = [
    {
      name: "Berlin Education & Career Conference",
      date: "July 8-10, 2026",
      location: "Berlin, Germany",
      description: "Connect with German universities and DAAD representatives",
      type: "Education Conference"
    },
    {
      name: "European Student Experience Forum",
      date: "July 16-18, 2026",
      location: "Frankfurt, Germany",
      description: "Networking event for international students in Europe",
      type: "Networking Event"
    },
    {
      name: "Germany Tech & Engineering Summit",
      date: "July 23-25, 2026",
      location: "Munich, Germany",
      description: "Meet with German tech companies and engineering leaders",
      type: "Industry Summit"
    }
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-700">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1525621007947-a69658efd03f?w=1920')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              🇩🇪 Germany
            </h1>
            <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
              Tuition-free education with world-class engineering and research. Experience the heart of Europe.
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
                    <p className="text-gray-700 font-bold">{level.tuition}</p>
                  </div>
                  <p className="text-gray-600">{level.description}</p>
                </div>

                <div className="border-t border-amber-200 pt-6">
                  <p className="text-sm font-semibold text-amber-700 mb-4">Top Universities & Programs</p>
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
              Explore Germany for professional development and networking opportunities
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
                <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 p-6">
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

      {/* Why Germany Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Why Choose Germany?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Tuition-free or low-cost education at public universities",
              "World-renowned engineering and technical programs",
              "Strong apprenticeship opportunities with major corporations",
              "Central location in Europe for travel and networking",
              "DAAD scholarships and support for international students",
              "Work opportunities while studying and post-graduation"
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
              Ready to Study in Germany?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">
              Get personalized guidance for your German university applications and student visa process.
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
