// src/pages/FAQ.jsx
import { motion } from 'framer-motion'

export default function FAQ() {
  const faqs = [
    {
      question: "What services do you provide?",
      answer: "I specialize in Full-Stack Web Development, AI Integration, and UI/UX Design. I build high-performance web applications using React, Next.js, and modern backends."
    },
    {
      question: "Are you available for freelance projects?",
      answer: "Yes! I am currently open to freelance opportunities and long-term collaborations. Feel free to reach out through the contact page."
    },
    {
      question: "What is your typical project timeline?",
      answer: "Timelines vary depending on project complexity. A standard landing page might take 1 week, while a complete full-stack platform can take 4-8 weeks."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Absolutely. I provide support and maintenance after the project goes live to ensure everything runs smoothly and stays updated."
    }
  ]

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
          className="text-5xl md:text-7xl font-bold text-white mb-16 text-center"
        >
          Frequently Asked <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB84D] to-orange-500">Questions</span>
        </motion.h1>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-[#FFB84D]/30 transition-all"
            >
              <h3 className="text-2xl font-bold text-[#FFB84D] mb-4">{faq.question}</h3>
              <p className="text-gray-300 text-lg leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
