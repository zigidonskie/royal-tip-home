import '../styles/globals.css'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import Script from 'next/script'

export const metadata = {
  title: 'Royal Tip Home | Premium Travel Consultancy',
  description: 'Ghana\'s premier travel consultancy specializing in study abroad and work abroad services. Your gateway to global opportunities.',
  keywords: 'travel consultancy, study abroad, work abroad, Ghana, international education, global careers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <FloatingWhatsApp />
        <Script 
          src="https://assets.calendly.com/assets/external/widget.js" 
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}

