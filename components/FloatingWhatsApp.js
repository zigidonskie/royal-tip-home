'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)

  const phoneNumber = '233533122929'

  // Show button after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = () => {
    // Opens WhatsApp on mobile, WhatsApp Web on desktop
    window.open(`https://wa.me/${phoneNumber}`, '_blank')
  }

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isVisible ? 1 : 0, 
        opacity: isVisible ? 1 : 0 
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contact us on WhatsApp"
    >
      {/* Main Button */}
      <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-amber-400 via-yellow-500 to-gold-500 rounded-full shadow-lg shadow-amber-200/50 flex items-center justify-center text-white">
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8" />
      </div>
    </motion.button>
  )
}

