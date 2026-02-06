'use client'

import { motion } from 'framer-motion'
import { 
  Globe2, 
  MapPin, 
  BookOpen, 
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Heart
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'

export default function Countries() {
  const countries = [
    {
      name: "United Kingdom",
      flag: "🇬🇧",
      capital: "London",
      region: "Europe",
      study: {
        topUniversities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL"],
        popularCourses: ["MBA", "Law", "Medicine", "Engineering"],
        averageCost: "£15,000 - £35,000/year",
        visa: "Student Visa (Tier 4)"
      },
      work: {
        popularJobs: ["Healthcare", "Finance", "Technology", "Education"],
        averageSalary: "£30,000 - £60,000/year",
        workVisa: "Skilled Worker Visa"
      },
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
      accent: "from-rose-400 to-pink-500"
    },
    {
      name: "United States",
      flag: "🇺🇸",
      capital: "Washington D.C.",
      region: "North America",
      study: {
        topUniversities: ["Harvard University", "MIT", "Stanford University", "Yale"],
        popularCourses: ["Computer Science", "Business", "Engineering", "Medicine"],
        averageCost: "$25,000 - $50,000/year",
        visa: "F-1 Student Visa"
      },
      work: {
        popularJobs: ["Technology", "Finance", "Healthcare", "Engineering"],
        averageSalary: "$50,000 - $100,000/year",
        workVisa: "H-1B Visa"
      },
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800",
      accent: "from-purple-400 to-violet-500"
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      capital: "Ottawa",
      region: "North America",
      study: {
        topUniversities: ["University of Toronto", "McGill University", "UBC", "McMaster"],
        popularCourses: ["Engineering", "Business", "Computer Science", "Health Sciences"],
        averageCost: "CAD 15,000 - 30,000/year",
        visa: "Study Permit"
      },
      work: {
        popularJobs: ["Healthcare", "Technology", "Engineering", "Finance"],
        averageSalary: "CAD 45,000 - 80,000/year",
        workVisa: "Post-Graduation Work Permit"
      },
      image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800",
      accent: "from-emerald-400 to-teal-500"
    },
    {
      name: "Australia",
      flag: "🇦🇺",
      capital: "Canberra",
      region: "Oceania",
      study: {
        topUniversities: ["University of Melbourne", "Australian National University", "UNSW", "Monash"],
        popularCourses: ["Business", "Engineering", "Medicine", "Environmental Science"],
        averageCost: "AUD 20,000 - 35,000/year",
        visa: "Student Visa (500)"
      },
      work: {
        popularJobs: ["Healthcare", "Mining", "Technology", "Education"],
        averageSalary: "AUD 50,000 - 90,000/year",
        workVisa: "Temporary Skill Shortage Visa"
      },
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800",
      accent: "from-amber-400 to-orange-400"
    },
    {
      name: "Germany",
      flag: "🇩🇪",
      capital: "Berlin",
      region: "Europe",
      study: {
        topUniversities: ["TU Munich", "Heidelberg University", "LMU Munich", "Humboldt University"],
        popularCourses: ["Engineering", "Automotive", "Business", "Sciences"],
        averageCost: "Free (public universities)",
        visa: "Student Visa"
      },
      work: {
        popularJobs: ["Engineering", "Technology", "Healthcare", "Automotive"],
        averageSalary: "€45,000 - €70,000/year",
        workVisa: "EU Blue Card"
      },
      image: "https://images.unsplash.com/photo-1467269204594-9661b133dd2b?w=800",
      accent: "from-slate-400 to-gray-500"
    },
    {
      name: "Dubai (UAE)",
      flag: "🇦🇪",
      capital: "Abu Dhabi",
      region: "Middle East",
      study: {
        topUniversities: ["American University in Dubai", "Dubai University", "Heriot-Watt University"],
        popularCourses: ["Business", "Finance", "Architecture", "Hospitality"],
        averageCost: "AED 30,000 - 60,000/year",
        visa: "Student Visa"
      },
      work: {
        popularJobs: ["Finance", "Hospitality", "Construction", "Technology"],
        averageSalary: "AED 60,000 - 150,000/year",
        workVisa: "Employment Visa"
      },
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
      accent: "from-amber-300 to-yellow-400"
    },
    {
      name: "Singapore",
      flag: "🇸🇬",
      capital: "Singapore",
      region: "Asia",
      study: {
        topUniversities: ["NUS", "NTU", "SMU", "SUTD"],
        popularCourses: ["Business", "Technology", "Finance", "Engineering"],
        averageCost: "SGD 20,000 - 40,000/year",
        visa: "Student Pass"
      },
      work: {
        popularJobs: ["Finance", "Technology", "Healthcare", "Education"],
        averageSalary: "SGD 48,000 - 84,000/year",
        workVisa: "Employment Pass"
      },
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800",
      accent: "from-red-400 to-rose-500"
    },
    {
      name: "France",
      flag: "🇫🇷",
      capital: "Paris",
      region: "Europe",
      study: {
        topUniversities: ["Sorbonne University", "École Polytechnique", "HEC Paris", "Paris Sciences et Lettres"],
        popularCourses: ["Business", "Arts", "Fashion", "Engineering"],
        averageCost: "€3,000 - 15,000/year (public)",
        visa: "Student Visa"
      },
      work: {
        popularJobs: ["Hospitality", "Fashion", "Finance", "Technology"],
        averageSalary: "€35,000 - 55,000/year",
        workVisa: "Temporary Worker Visa"
      },
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
      accent: "from-blue-400 to-indigo-400"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-amber-50">
          {/* Decorative circles */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-rose-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-3xl"></div>
        </div>

        {/* Floating elements */}
        <motion.div 
          className="absolute top-24 right-[15%]"
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="w-8 h-8 text-rose-400" />
        </motion.div>
        <motion.div 
          className="absolute bottom-32 left-[12%]"
          animate={{ y: [0, 15, 0], rotate: [0, -8, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Heart className="w-6 h-6 text-pink-400" />
        </motion.div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-md text-rose-600 rounded-full text-sm font-medium mb-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Globe2 className="w-4 h-4" />
              Global Destinations
            </motion.span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-rose-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Discover Your Perfect{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 bg-clip-text text-transparent font-medium">
                Study Abroad
              </span>
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                <path
                  d="M0,8 Q50,12 100,8 T200,8"
                  fill="none"
                  stroke="url(#underline)"
                  strokeWidth="2"
                />
                <defs>
                  <linearGradient id="underline" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity="0" />
                    <stop offset="50%" stopColor="#fb7185" />
                    <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
            {' '}Journey
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-rose-700/70 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Explore breathtaking destinations where world-class education meets unforgettable experiences
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {['8 Stunning Countries', 'World-Class Universities', 'Dream Career'].map((item, idx) => (
              <motion.span
                key={item}
                className="px-5 py-2 bg-white/50 backdrop-blur-sm rounded-full text-sm text-rose-800 shadow-sm"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.8)" }}
              >
                ✨ {item}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-rose-300 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 bg-rose-400 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Countries Grid */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-rose-50/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-5 py-2 bg-rose-100/50 text-rose-600 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-4 h-4" />
              Curated Destinations
            </motion.span>
            <h2 className="text-3xl sm:text-4xl font-light text-rose-900 mb-4">
              Where Dreams Take Flight
            </h2>
            <p className="text-rose-600/70 max-w-2xl mx-auto font-light text-lg">
              Handpicked destinations offering exceptional education and career opportunities in the world's most beautiful locations
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {countries.map((country, index) => (
              <motion.div
                key={country.name}
                variants={itemVariants}
                className="group"
              >
                {/* Elegant Card */}
                <div className="relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ease-out">
                  {/* Decorative gradient accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${country.accent}`}></div>
                  
                  {/* Image Section */}
                  <div className="relative h-52 sm:h-56 overflow-hidden">
                    <motion.img
                      src={country.image}
                      alt={country.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                    
                    {/* Floating flag & name */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      <motion.div 
                        className="flex items-center gap-3 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-2 shadow-sm"
                        whileHover={{ scale: 1.02 }}
                      >
                        <span className="text-2xl">{country.flag}</span>
                        <div>
                          <p className="text-sm font-medium text-rose-900 leading-none">{country.name}</p>
                          <p className="text-xs text-rose-600/70 mt-0.5">{country.capital}</p>
                        </div>
                      </motion.div>
                      <span className="px-3 py-1 bg-white/80 backdrop-blur-md rounded-full text-xs text-rose-700 shadow-sm">
                        {country.region}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 sm:p-7">
                    {/* Study Opportunities */}
                    <div className="mb-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`p-1.5 rounded-lg bg-gradient-to-br ${country.accent}`}>
                          <BookOpen className="w-4 h-4 text-white" />
                        </div>
                        <h3 className="text-base font-medium text-rose-900">Study Here</h3>
                      </div>
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm text-rose-700/80">{country.study.visa}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0" />
                          <span className="text-sm text-rose-700/80">{country.study.averageCost}</span>
                        </div>
                      </div>
                    </div>

                    {/* Work Opportunities */}
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 rounded-lg bg-rose-100">
                          <Briefcase className="w-4 h-4 text-rose-600" />
                        </div>
                        <h3 className="text-base font-medium text-rose-900">Work Here</h3>
                      </div>
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm text-rose-700/80">{country.work.workVisa}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 flex-shrink-0 text-center text-sm">💰</span>
                          <span className="text-sm text-rose-700/80">{country.work.averageSalary}</span>
                        </div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-pink-500 text-white font-medium py-3.5 px-6 rounded-2xl shadow-md shadow-rose-200"
                      whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -15px rgba(244, 114, 182, 0.4)" }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Explore {country.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>

                  {/* Subtle shimmer effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex flex-col items-center">
              <p className="text-rose-600/70 mb-6 font-light text-lg">
                Still deciding? Let us help you find your perfect match
              </p>
              <motion.button
                className="group relative px-8 py-4 bg-white rounded-full shadow-lg shadow-rose-100 text-rose-700 font-medium overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500" />
                  Get Personalized Recommendations
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}

