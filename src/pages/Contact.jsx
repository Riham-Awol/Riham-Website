// src/pages/Contact.jsx
import { motion } from 'framer-motion'
import { Envelope, Phone, MapPin, GithubLogo, LinkedinLogo, ArrowRight } from 'phosphor-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', message: ''
  })
  const [status, setStatus] = useState('') // '', 'sending', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch('https://formspree.io/f/mlgawoyp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', phone: '', message: '' })
        setTimeout(() => setStatus(''), 5000)
      } else {
        setStatus('error')
      }
    } catch (error) {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="min-h-screen bg-gradient-to-br from-black via-[#0a001f] to-[#1a0033] relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-96 h-96 bg-[#FFB84D]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* SECTION 1: Hero */}
          <div className="pt-32 pb-20 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-tight"
            >
              Let's connect.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB84D] via-orange-400 to-yellow-500">
                Reach out today.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto"
            >
              Have a question or want to work together? Drop me a message below.
            </motion.p>
          </div>

          {/* SECTION 2: Form + Contact Info (2 columns) */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 pb-32">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <input type="text" placeholder="Your Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6 text-white placeholder-gray-500 focus:border-[#FFB84D] focus:outline-none transition" />
                  <input type="email" placeholder="Your Email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6 text-white placeholder-gray-500 focus:border-[#FFB84D] focus:outline-none transition" />
                </div>

                <input type="tel" placeholder="Your Phone Number" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6 text-white placeholder-gray-500 focus:border-[#FFB84D] focus:outline-none transition" />

                <textarea rows={6} placeholder="Your Message..." required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6 text-white placeholder-gray-500 focus:border-[#FFB84D] focus:outline-none resize-none transition" />

                <motion.button 
                  whileHover={{ scale: 1.03 }} 
                  whileTap={{ scale: 0.98 }} 
                  type="submit"
                  disabled={status === 'sending'}
                  className={`w-full font-bold text-xl py-7 rounded-2xl shadow-2xl transition-all ${
                    status === 'success' 
                      ? 'bg-green-500 text-white shadow-green-500/30' 
                      : status === 'error'
                      ? 'bg-red-500 text-white shadow-red-500/30'
                      : 'bg-gradient-to-r from-[#FFB84D] to-orange-600 text-black shadow-orange-500/30 hover:shadow-orange-500/60'
                  }`}
                >
                  {status === 'sending' ? 'Sending...' : 
                   status === 'success' ? 'Message Sent!' : 
                   status === 'error' ? 'Something went wrong. Try again.' : 
                   'Send Message'}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h3 className="text-4xl font-bold text-[#FFB84D] mb-10">Connect with me</h3>
                <div className="space-y-8 text-lg">
                  <a href="mailto:rihamha1920@gmail.com" className="flex items-center gap-5 text-gray-300 hover:text-[#FFB84D] transition">
                    <Envelope size={32} weight="fill" className="text-[#FFB84D]" /> rihamha1920@gmail.com
                  </a>
                  <div className="flex items-center gap-5 text-gray-300">
                    <Phone size={32} weight="fill" className="text-[#FFB84D]" /> +251 970 64 66 44
                  </div>
                  <div className="flex items-center gap-5 text-gray-300">
                    <MapPin size={32} weight="fill" className="text-[#FFB84D]" /> Addis Ababa, Ethiopia
                  </div>
                </div>
                <div className="flex gap-6 mt-10">
                  <a href="https://github.com/Riham-Awol" target="_blank" rel="noopener noreferrer" className="w-16 h-16 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center hover:bg-[#FFB84D] hover:text-black transition">
                    <GithubLogo size={32} weight="fill" />
                  </a>
                  <a href="https://linkedin.com/in/riham-awol" target="_blank" rel="noopener noreferrer" className="w-16 h-16 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center hover:bg-[#FFB84D] hover:text-black transition">
                    <LinkedinLogo size={32} weight="fill" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </>
  )
}