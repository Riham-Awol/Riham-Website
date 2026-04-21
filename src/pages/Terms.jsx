// src/pages/Terms.jsx
import { motion } from 'framer-motion'

export default function Terms() {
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
          Terms & <span className="text-[#FFB84D]">Conditions</span>
        </motion.h1>

        <div className="space-y-12 text-gray-300 text-lg leading-relaxed">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Riham Awol Hassen's website for personal, non-commercial transitory viewing only.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6">3. Disclaimer</h2>
            <p>
              The materials on this website are provided on an 'as is' basis. I make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-6">4. Limitations</h2>
            <p>
              In no event shall Riham Awol Hassen or her suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
