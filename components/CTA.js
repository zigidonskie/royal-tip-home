'use client'

import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-royal-900 via-royal-800 to-royal-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Ready to Start Your Global Journey?
          </h2>
          <p className="text-xl text-royal-200 mb-8">
            Book a free consultation with our expert consultants today and take the first step towards your dreams.
          </p>
          <motion.a
            href="/#contact"
            className="inline-block px-8 py-4 bg-gold-500 text-white font-medium rounded-lg 
                     hover:bg-gold-600 transition-all duration-300 
                     shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Free Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

