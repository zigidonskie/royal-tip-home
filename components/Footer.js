'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const servicesLinks = [
    { name: 'Study Abroad', href: '/study-abroad' },
    { name: 'Work Abroad', href: '/work-abroad' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Consultation', href: '/contact' },
  ]

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">R</span>
              </div>
              <span className="ml-3 text-xl font-serif font-bold text-white">
                Royal Tip Home
              </span>
            </Link>
            <p className="text-amber-200 text-sm leading-relaxed">
              Ghana's premier travel consultancy helping dreams take flight worldwide.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-amber-400 font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-amber-200 hover:text-amber-400 text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-amber-400 font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-amber-200 hover:text-amber-400 text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-amber-400 font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-amber-200 text-sm">
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-amber-500 flex-shrink-0" />
                <a href="tel:+233533122929" className="hover:text-amber-400 transition-colors">
                  +233 53 312 2929
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-amber-500 flex-shrink-0" />
                <a href="mailto:info@royaltiphome.com" className="hover:text-amber-400 transition-colors">
                  info@royaltiphome.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Accra, Ghana</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700 mt-10 pt-6 text-center">
          <p className="text-amber-300 text-sm">
            © 2024 Royal Tip Home. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

