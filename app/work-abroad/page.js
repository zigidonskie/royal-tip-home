'use client'

import { motion } from 'framer-motion'
import { 
  Briefcase, 
  Building2,
  Globe2,
  ArrowRight,
  TrendingUp,
  Users,
  DollarSign,
  Shield
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'

export default function WorkAbroad() {
  const opportunities = [
    {
      category: "Healthcare",
      jobs: ["Nurse", "Doctor", "Medical Technician"],
      countries: ["UK", "Canada", "Australia", "Germany"],
      salary: "$50,000 - $150,000/year",
      demand: "Very High",
      icon: <Users className="w-10 h-10" />
    },
    {
      category: "Technology",
      jobs: ["Software Engineer", "Data Scientist", "DevOps"],
      countries: ["USA", "UK", "Dubai", "Singapore"],
      salary: "$60,000 - $180,000/year",
      demand: "Extremely High",
      icon: <TrendingUp className="w-10 h-10" />
    },
    {
      category: "Engineering",
      jobs: ["Civil Engineer", "Mechanical Engineer", "Electrical"],
      countries: ["Canada", "Australia", "Germany", "UAE"],
      salary: "$55,000 - $120,000/year",
      demand: "High",
      icon: <Building2 className="w-10 h-10" />
    },
    {
      category: "Education",
      jobs: ["Teacher", "Professor", "Tutor"],
      countries: ["UK", "UAE", "China", "Singapore"],
      salary: "$35,000 - $80,000/year",
      demand: "Moderate",
      icon: <Briefcase className="w-10 h-10" />
    },
    {
      category: "Hospitality",
      jobs: ["Hotel Manager", "Chef", "Event Coordinator"],
      countries: ["UAE", "Singapore", "UK", "USA"],
      salary: "$30,000 - $75,000/year",
      demand: "High",
      icon: <Globe2 className="w-10 h-10" />
    },
    {
      category: "Skilled Trades",
      jobs: ["Electrician", "Plumber", "Carpenter"],
      countries: ["Canada", "Australia", "Germany"],
      salary: "$40,000 - $70,000/year",
      demand: "High",
      icon: <DollarSign className="w-10 h-10" />
    }
  ]

  const process = [
    {
      step: "01",
      title: "Profile Assessment",
      description: "We evaluate your skills, experience, and qualifications to match you with suitable opportunities."
    },
    {
      step: "02",
      title: "Job Matching",
      description: "Our global network connects you with employers seeking talented professionals like you."
    },
    {
      step: "03",
      title: "Interview Preparation",
      description: "Mock interviews and guidance to help you shine in front of international employers."
    },
    {
      step: "04",
      title: "Visa Processing",
      description: "Complete support for work permit and visa applications with legal experts."
    },
    {
      step: "05",
      title: "Relocation Support",
      description: "Assistance with accommodation, banking, and settling into your new country."
    }
  ]

  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Higher Salaries",
      description: "Earn significantly more compared to local positions in your home country."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Career Growth",
      description: "Access global career opportunities and professional development."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Work-Life Balance",
      description: "Enjoy better working conditions and benefits in many countries."
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Global Experience",
      description: "Immerse yourself in new cultures and expand your worldview."
    }
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-600 via-royal-800 to-royal-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920')] bg-cover bg-center opacity-15"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-royal-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span 
            className="inline-block px-4 py-2 bg-gold-500/20 text-gold-300 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Work Abroad Services
          </motion.span>
          
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Build Your Career{' '}
            <span className="text-gradient bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
              On A Global Stage
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl text-royal-200 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Connect with top employers worldwide and take your professional journey to new heights.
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
            <span className="text-gold-600 font-medium mb-2 block">Why Work Abroad?</span>
            <h2 className="section-title">Unlock Global Career Opportunities</h2>
            <p className="section-subtitle mx-auto">
              Discover the advantages of building your career on the international stage.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="p-6 rounded-xl bg-royal-50 hover:bg-gold-50 transition-colors duration-300 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center text-gold-600">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-royal-900 mb-2">{benefit.title}</h3>
                <p className="text-royal-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20 bg-royal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-600 font-medium mb-2 block">Job Categories</span>
            <h2 className="section-title">In-Demand Overseas Jobs</h2>
            <p className="section-subtitle mx-auto">
              Explore high-demand job categories and find your perfect international role.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp, index) => (
              <motion.div
                key={opp.category}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center text-gold-600">
                      {opp.icon}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-royal-900">{opp.category}</h3>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div>
                      <span className="text-sm text-royal-500">Popular Jobs:</span>
                      <p className="text-royal-700 font-medium">{opp.jobs.join(", ")}</p>
                    </div>
                    <div>
                      <span className="text-sm text-royal-500">Available in:</span>
                      <p className="text-royal-700 font-medium">{opp.countries.join(", ")}</p>
                    </div>
                    <div>
                      <span className="text-sm text-royal-500">Salary Range:</span>
                      <p className="text-gold-600 font-medium">{opp.salary}</p>
                    </div>
                    <div>
                      <span className="text-sm text-royal-500">Demand:</span>
                      <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        {opp.demand}
                      </span>
                    </div>
                  </div>
                  
                  <a href="https://wa.me/233533122929" target="_blank" rel="noopener noreferrer">
                    <motion.button
                      className="w-full flex items-center justify-center text-gold-600 font-medium py-2 rounded-lg hover:bg-gold-50 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      Explore Jobs
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </motion.button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-600 font-medium mb-2 block">Our Process</span>
            <h2 className="section-title">Your Path to Working Abroad</h2>
            <p className="section-subtitle mx-auto">
              A streamlined process to help you land your dream international job.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-4">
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
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-white font-serif font-bold text-xl">
                    {step.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold-300 to-transparent"></div>
                  )}
                </div>
                <h3 className="text-lg font-serif font-bold text-royal-900 mb-2">{step.title}</h3>
                <p className="text-royal-600 text-sm">{step.description}</p>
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

