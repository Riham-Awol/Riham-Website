import { motion } from 'framer-motion'
import { ArrowRight } from 'phosphor-react'
import { Link } from 'react-router-dom'

export default function Banner() {
  return (
    <div className="max-w-7xl mx-auto px-6 mb-12">
      <section className="w-full bg-black relative overflow-hidden rounded-3xl border border-white/10 group shadow-2xl">
        {/* Smooth Gradient Backdrop */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-black to-orange-900/30 opacity-80" />
        
        {/* Decorative background text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
          <span className="text-[15vw] font-black text-white whitespace-nowrap">EXCELLENCE</span>
        </div>

        <div className="max-w-6xl mx-auto px-8 relative z-10 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl text-center md:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              When excellence is possible, <span className="text-[#FFB84D]">good is not enough.</span>
            </h2>
            <p className="text-base md:text-lg text-gray-400">
              Let's build something truly amazing together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/contact" 
              className="group/btn bg-[#FFB84D] text-black px-10 py-4 rounded-full text-lg font-bold flex items-center gap-3 hover:shadow-2xl hover:shadow-[#FFB84D]/30 transition-all duration-300"
            >
              Start Project <ArrowRight size={24} weight="bold" className="group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
