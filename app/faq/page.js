'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronDown, 
  ChevronUp,
  MessageCircle,
  ArrowRight,
  Phone,
  Mail,
  Clock,
  BookOpen,
  CheckCircle2
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

// FAQ Item Component
function FAQItem({ question, answer, isOpen, onClick, index }) {
  return (
    <motion.div
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen 
          ? 'border-amber-400 bg-gradient-to-br from-amber-50 to-white shadow-lg shadow-amber-100/40' 
          : 'border-amber-100 bg-white hover:border-amber-200'
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <button
        onClick={onClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <div className="flex items-center gap-4">
          <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            isOpen 
              ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white' 
              : 'bg-amber-100 text-amber-600'
          }`}>
            {index + 1}
          </span>
          <span className={`text-lg font-semibold ${
            isOpen ? 'text-amber-900' : 'text-royal-900'
          }`}>
            {question}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-amber-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-amber-400" />
          )}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pl-16">
              <div className="h-px bg-gradient-to-r from-amber-300 to-transparent mb-4"></div>
              <p className="text-royal-600 leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const faqs = [
  {
    question: "How long does the study abroad process take?",
    answer: "The study abroad process typically takes 3-6 months, depending on the destination country and program. We recommend starting 6-12 months before your intended start date to allow sufficient time for university applications, visa processing, and pre-departure preparations."
  },
  {
    question: "What are the visa requirements for studying abroad?",
    answer: "Visa requirements vary by country but generally include: proof of acceptance from a recognized institution, valid passport, financial capacity proof, health insurance, language proficiency tests (IELTS/TOEFL), and sometimes biometric verification. Our consultants will guide you through the specific requirements for your chosen destination."
  },
  {
    question: "Do you help with scholarship applications?",
    answer: "Yes! We assist with identifying and applying for scholarships, grants, and financial aid opportunities that match your academic profile and career goals. We have helped numerous students secure partial and full scholarships for programs worldwide."
  },
  {
    question: "What is your success rate for visa approvals?",
    answer: "We maintain a 95%+ visa approval rate, thanks to our thorough preparation, personalized approach, and meticulous attention to detail in every application. Our consultants ensure all documentation is complete and accurate before submission."
  },
  {
    question: "Can I work while studying abroad?",
    answer: "Work rights vary by country. Many countries allow international students to work part-time during their studies (typically 20 hours per week). Some countries also offer post-study work visas that allow graduates to work full-time. We'll help you understand the work regulations for your chosen destination."
  },
  {
    question: "What services are included in your consultation packages?",
    answer: "Our comprehensive packages include: university selection guidance, application assistance, document preparation, interview coaching, visa application support, pre-departure orientation, and post-arrival assistance. We offer customized packages to suit your specific needs and budget."
  },
  {
    question: "How do I book a consultation?",
    answer: "Booking a consultation is easy! You can schedule directly through our website using the Calendly widget, send us a message through the contact form, or call us directly. We offer both in-person consultations at our Accra office and virtual sessions via video call."
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Gold/Amber Gradient */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        {/* Gold/Amber Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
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
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <motion.span 
              className="inline-block px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium mb-6 border border-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Got Questions?
            </motion.span>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Frequently Asked{' '}
              <span className="text-amber-200">Questions</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-amber-100 max-w-2xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Find answers to common questions about studying and working abroad.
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

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
              Everything You Need to Know
            </h2>
            <p className="text-amber-800/70">
              Click on any question to reveal the answer.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Phone className="w-8 h-8" />,
                title: "Call Us",
                details: ["+233 53 312 2929"],
                subtitle: "Mon - Sat: 9AM - 6PM"
              },
              {
                icon: <Mail className="w-8 h-8" />,
                title: "Email Us",
                details: ["info@royaltiphome.com"],
                subtitle: "Response within 24 hours"
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Office Hours",
                details: ["Mon - Fri: 9AM - 6PM", "Sat: 10AM - 4PM"],
                subtitle: "Closed on Sundays"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-100 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-100/40 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-lg">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-amber-900 mb-2">{item.title}</h3>
                {item.details.map((detail, i) => (
                  <p key={i} className="text-royal-700 font-medium">{detail}</p>
                ))}
                <p className="text-amber-600/70 text-sm mt-2">{item.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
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
                <BookOpen className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Still have questions?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Our expert consultants are ready to answer all your questions and guide you on your journey abroad.
            </p>
            
            <motion.button
              className="inline-flex items-center gap-3 px-12 py-4 rounded-full bg-white text-amber-900 font-semibold text-lg shadow-2xl hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-amber-100/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
                <span>Free 30-min consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
                <span>95%+ success rate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
                <span>Expert guidance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

