// src/pages/PrivacyPolicy.jsx
import { motion } from 'framer-motion'

export default function PrivacyPolicy() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-[#0a001f] to-[#1a0033] relative overflow-hidden py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-[#FFB84D]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold text-white mb-16"
        >
          Privacy <span className="text-[#FFB84D]">Policy</span>
        </motion.h1>

        <div className="space-y-12 text-gray-300 text-lg leading-relaxed">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">1. Information I Collect</h2>
            <p>
              I only collect information that you voluntarily provide when you fill out the contact form. This usually includes your name, email address, phone number, and the content of your message.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6">2. How I Use Your Information</h2>
            <p>
              The information I collect is used solely to communicate with you regarding your inquiries or projects. I do not sell, trade, or otherwise transfer your information to outside parties.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6">3. Cookies</h2>
            <p>
              This website may use technical cookies to enhance the user experience. You can choose to disable cookies through your browser settings if you prefer.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6">4. Contact Me</h2>
            <p>
              If you have any questions regarding this privacy policy, you may contact me using the contact page on this website.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
