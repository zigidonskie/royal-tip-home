'use client'

import { motion } from 'framer-motion'
import { 
  Calendar,
  Globe2,
  Users,
  FileText,
  Plane,
  Building2,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'

export default function ConferenceVisa() {
  const benefits = [
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Global Networking",
      description: "Connect with professionals and experts from around the world at international conferences."
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Professional Growth",
      description: "Stay updated with the latest industry trends and innovations in your field."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaborative Opportunities",
      description: "Build partnerships and discover new business or research opportunities."
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Institutional Recognition",
      description: "Enhance your academic or professional credentials through international exposure."
    }
  ]

  const process = [
    {
      step: "01",
      title: "Conference Selection",
      description: "Help you identify and select relevant conferences based on your field and interests."
    },
    {
      step: "02",
      title: "Registration Assistance",
      description: "Guidance with conference registration and confirmation letter acquisition."
    },
    {
      step: "03",
      title: "Visa Application",
      description: "Complete support for conference visa application documentation and process."
    },
    {
      step: "04",
      title: "Travel Planning",
      description: "Assistance with travel arrangements, accommodation, and itinerary planning."
    }
  ]

  const popularConferences = [
    {
      name: "Technology & Innovation Summit",
      locations: ["USA", "Germany", "Singapore"],
      duration: "3-5 days",
      focus: "Tech, AI, Robotics"
    },
    {
      name: "International Education Conference",
      locations: ["UK", "Canada", "Australia"],
      duration: "4-7 days",
      focus: "Academic Research, Teaching"
    },
    {
      name: "Global Business Forum",
      locations: ["Dubai", "Singapore", "Switzerland"],
      duration: "2-4 days",
      focus: "Business, Finance, Trade"
    },
    {
      name: "Medical & Health Conference",
      locations: ["USA", "UK", "Japan"],
      duration: "5-7 days",
      focus: "Healthcare, Research, Medicine"
    },
    {
      name: "Engineering Excellence Conference",
      locations: ["Germany", "China", "Canada"],
      duration: "3-5 days",
      focus: "Engineering, Manufacturing"
    },
    {
      name: "Environmental Summit",
      locations: ["Sweden", "France", "Brazil"],
      duration: "4-6 days",
      focus: "Sustainability, Climate"
    }
  ]

  const requirements = [
    "Valid passport with at least 6 months validity",
    "Conference registration confirmation letter",
    "Letter of invitation from conference organizers",
    "Proof of funds for travel expenses",
    "Travel insurance coverage",
    "Return flight ticket",
    "Hotel reservation confirmation",
    "Recent passport-sized photographs",
    "Bank statements (last 3 months)",
    "Employment or enrollment proof"
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600 via-royal-800 to-royal-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920')] bg-cover bg-center opacity-15"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-royal-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span 
            className="inline-block px-4 py-2 bg-amber-500/20 text-amber-300 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Conference Visa Services
          </motion.span>
          
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Attend International Conferences{' '}
            <span className="text-gradient bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              With Ease
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl text-royal-200 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Expert guidance for securing conference visas to participate in global events, workshops, and professional gatherings worldwide.
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 font-medium mb-2 block">Why Attend Conferences?</span>
            <h2 className="section-title">Benefits of International Conferences</h2>
            <p className="section-subtitle mx-auto">
              Expand your horizons and grow professionally through international conference participation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="p-6 rounded-xl bg-royal-50 hover:bg-amber-50 transition-colors duration-300 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-600">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-royal-900 mb-2">{benefit.title}</h3>
                <p className="text-royal-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-royal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 font-medium mb-2 block">Our Process</span>
            <h2 className="section-title">Your Path to Conference Participation</h2>
            <p className="section-subtitle mx-auto">
              A streamlined process to help you secure your conference visa successfully.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="relative mb-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-serif font-bold text-xl">
                    {step.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-amber-300 to-transparent"></div>
                  )}
                </div>
                <h3 className="text-lg font-serif font-bold text-royal-900 mb-2">{step.title}</h3>
                <p className="text-royal-600 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Conferences */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 font-medium mb-2 block">Popular Events</span>
            <h2 className="section-title">Upcoming Conference Opportunities</h2>
            <p className="section-subtitle mx-auto">
              Explore popular international conferences across various fields.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularConferences.map((conf, index) => (
              <motion.div
                key={conf.name}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-amber-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-600">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-royal-900">{conf.name}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Globe2 className="w-5 h-5 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-royal-600 text-sm">Locations: {conf.locations.join(", ")}</span>
                    </div>
                    <div className="flex items-start">
                      <Clock className="w-5 h-5 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-royal-600 text-sm">Duration: {conf.duration}</span>
                    </div>
                    <div className="flex items-start">
                      <FileText className="w-5 h-5 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-royal-600 text-sm">Focus: {conf.focus}</span>
                    </div>
                  </div>
                  
                  <a href="https://wa.me/233533122929" target="_blank" rel="noopener noreferrer">
                    <motion.button
                      className="mt-4 w-full flex items-center justify-center text-amber-600 font-medium py-2 rounded-lg hover:bg-amber-50 transition-colors"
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

      {/* Requirements */}
      <section className="py-20 bg-royal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-600 font-medium mb-2 block">Document Checklist</span>
              <h2 className="section-title">Conference Visa Requirements</h2>
              <p className="text-royal-600 mb-8">
                Prepare the necessary documents for your conference visa application with our comprehensive checklist.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {requirements.map((req, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-royal-700 text-sm">{req}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-600">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-royal-900">High Success Rate</h3>
                  <p className="text-royal-600 text-sm">98% approval rate for conference visas</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-royal-50 rounded-xl">
                  <h4 className="font-medium text-royal-900 mb-2">Processing Time</h4>
                  <p className="text-royal-600 text-sm">7-14 business days for most countries</p>
                </div>
                <div className="p-4 bg-royal-50 rounded-xl">
                  <h4 className="font-medium text-royal-900 mb-2">Visa Validity</h4>
                  <p className="text-royal-600 text-sm">Typically 30-90 days depending on conference duration</p>
                </div>
                <div className="p-4 bg-royal-50 rounded-xl">
                  <h4 className="font-medium text-royal-900 mb-2">Entry Type</h4>
                  <p className="text-royal-600 text-sm">Single or multiple entry based on itinerary</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}

