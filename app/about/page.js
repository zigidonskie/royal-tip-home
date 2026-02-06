'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  GraduationCap, 
  Briefcase, 
  Globe2, 
  Award,
  Users,
  Heart,
  ArrowRight,
  CheckCircle2,
  Target,
  Lightbulb,
  Shield
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'

export default function About() {
  const team = [
    {
      name: "Christian Amponsah Archer",
      role: "Founder & CEO",
      image: "/executives%20profile/ceo.png",
      bio: "Former admissions officer with 10+ years in international education"
    },
    {
      name: "Shadrack Asamoah Badu",
      role: "Head of Study Abroad",
      image: "/executives%20profile/counselor3.jpeg",
      bio: "Expert in UK and USA university applications and visa processes."
    },
    {
      name: "Pearl Archer",
      role: "Head of Work Abroad",
      image: "/executives%20profile/counselor2.png",
      bio: "Specializes in work visa placements across Europe and Middle East."
    }
  ]

  const stats = [
    { number: "2,500+", label: "Students Placed" },
    { number: "95%", label: "Visa Success Rate" },
    { number: "20+", label: "Partner Countries" },
    { number: "10+", label: "Years Experience" }
  ]

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Client Success",
      description: "Your dreams and goals are at the heart of everything we do."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for perfection in every consultation and service we provide."
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Global Vision",
      description: "Connecting talented individuals with opportunities across borders."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Integrity",
      description: "Building lasting relationships through honest and transparent services."
    }
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Gold/Amber Gradient */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Gold/Amber Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1525921429618-f5170869b628?w=1920')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/30 to-amber-800/50"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative gold elements */}
            <motion.div 
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Globe2 className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <motion.span 
              className="inline-block px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium mb-6 border border-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Premium Travel Consultancy
            </motion.span>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Your Gateway to{' '}
              <span className="text-amber-200">Global Opportunities
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl sm:text-2xl text-amber-100 max-w-3xl mx-auto leading-relaxed font-light mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Royal Tip Home is Ghana's premier luxury consultancy for studying and working abroad. 
              We transform dreams into reality with personalized guidance and proven expertise.
            </motion.p>

            {/* CTA Button with Gold/Amber Gradient */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-white via-amber-100 to-white text-amber-900 font-semibold shadow-2xl hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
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

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image representing studying/working abroad */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                  alt="Students and professionals collaborating"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent"></div>
              </div>
              {/* Floating badge */}
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-serif font-bold text-amber-900">10+</p>
                    <p className="text-sm text-royal-600">Years of Excellence</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Mission & Vision Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-6">
                Empowering Dreams Beyond Borders
              </h2>
              <p className="text-lg text-royal-600 mb-6 leading-relaxed">
                <strong className="text-amber-800">Our Mission:</strong> To make international education and career opportunities accessible to every ambitious individual by providing expert guidance, personalized support, and proven strategies for success.
              </p>
              <p className="text-lg text-royal-600 mb-8 leading-relaxed">
                <strong className="text-amber-800">Our Vision:</strong> To be Africa's most trusted gateway to global opportunities, transforming lives and building a community of successful professionals who contribute meaningfully to the global stage.
              </p>

              <div className="flex flex-wrap gap-4">
                {[
                  "Personalized Guidance",
                  "Global Partnerships",
                  "Proven Track Record",
                  "End-to-End Support"
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                    <span className="text-amber-800 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-amber-200 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Our Core Values
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              What We Stand For
            </h2>
            <p className="text-lg text-royal-600 max-w-2xl mx-auto">
              Our core values guide every decision and interaction, ensuring we deliver exceptional service.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="group p-8 rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-100 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-100/40 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-amber-900 mb-3">{value.title}</h3>
                <p className="text-royal-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-24 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Meet Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              Expert Consultants Dedicated to Your Success
            </h2>
            <p className="text-lg text-royal-600 max-w-2xl mx-auto">
              Our team comprises experienced professionals who understand the complexities of international travel and migration.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-amber-100/40 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                {/* Image with animation */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.button
                      className="px-6 py-3 bg-white rounded-full text-amber-900 font-medium shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Profile
                    </motion.button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-amber-900 mb-1">{member.name}</h3>
                  <p className="text-amber-600 font-medium mb-3">{member.role}</p>
                  <p className="text-royal-600 text-sm leading-relaxed">{member.bio}</p>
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
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">
              Book a free consultation with our expert consultants and take the first step towards your global dreams.
            </p>
            
            <motion.button
              className="inline-flex items-center gap-3 px-12 py-4 rounded-full bg-white text-amber-900 font-semibold text-lg shadow-2xl hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

