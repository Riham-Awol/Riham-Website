// import { motion } from 'framer-motion'

// const skills = [
//   { name: "React / Next.js", level: 95 },
//   { name: "Node.js", level: 88 },
//   { name: "TypeScript", level: 90 },
//   { name: "Tailwind CSS", level: 98 },
//   { name: "MySQL / Prisma", level: 92 },
//   { name: "Odoo Development", level: 85 },
//   { name: "AI & Automation", level: 82 },
//   { name: "UI/UX Design", level: 90 },
// ]

// export default function Skills() {
//   return (
//     <section className="py-32 bg-[#74512D]/20">
//       <div className="max-w-5xl mx-auto px-8">
//         <motion.h1
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           className="text-5xl md:text-7xl font-bold text-[#FEBA17] text-center mb-20"
//         >
//           Technical Expertise
//         </motion.h1>

//         <div className="space-y-10">
//           {skills.map((skill, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ delay: i * 0.1 }}
//             >
//               <div className="flex justify-between mb-2">
//                 <span className="text-xl font-semibold text-[#F8F4E1]">{skill.name}</span>
//                 <span className="text-[#FEBA17]">{skill.level}%</span>
//               </div>
//               <div className="h-6 bg-[#4E1F00]/50 rounded-full overflow-hidden">
//                 <motion.div
//                   initial={{ width: 0 }}
//                   whileInView={{ width: `${skill.level}%` }}
//                   transition={{ duration: 1.5, ease: "easeOut" }}
//                   className="h-full bg-gradient-to-r from-[#FEBA17] to-[#FEBA17]/70"
//                 />
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }


// src/pages/Skills.jsx
import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight, Code, Palette, Database, Brain, Wrench, Sparkle } from 'phosphor-react'

const allSkills = [
  // Web Development
  { name: "React", level: 98, years: "5+ years", desc: "Advanced hooks, context, performance optimization", category: "web", icon: <Code /> },
  { name: "Next.js 14+", level: 96, years: "4 years", desc: "App Router, Server Components, SSR/SSG", category: "web", icon: <Code /> },
  { name: "TypeScript", level: 94, years: "4 years", desc: "Strict typing, generics, advanced patterns", category: "web", icon: <Code /> },
  { name: "Node.js", level: 90, years: "4 years", desc: "Express, REST APIs, authentication", category: "web", icon: <Code /> },
  { name: "JavaScript", level: 88, years: "6 years", desc: "ES6+, async/await, modern syntax", category: "web", icon: <Code /> },

  // UI/UX Design
  { name: "Tailwind CSS", level: 99, years: "4 years", desc: "Utility-first mastery, custom designs", category: "design", icon: <Palette /> },
  { name: "Framer Motion", level: 95, years: "3 years", desc: "Complex animations & micro-interactions", category: "design", icon: <Palette /> },
  { name: "Figma", level: 92, years: "4 years", desc: "UI design, prototyping, design systems", category: "design", icon: <Palette /> },

  // Databases
  { name: "MySQL", level: 93, years: "5 years", desc: "Complex queries, indexing, optimization", category: "db", icon: <Database /> },
  { name: "PostgreSQL", level: 89, years: "3 years", desc: "JSONB, advanced relations", category: "db", icon: <Database /> },
  { name: "Prisma ORM", level: 94, years: "3 years", desc: "Type-safe database access", category: "db", icon: <Database /> },

  // AI & Automation
  { name: "AI Agents", level: 87, years: "2 years", desc: "LangChain, GPT-4, RAG pipelines", category: "ai", icon: <Brain /> },
  { name: "Automation Scripts", level: 90, years: "3 years", desc: "Python, Puppeteer, Playwright", category: "ai", icon: <Brain /> },

  // Tools & DevOps
  { name: "Git / GitHub", level: 98, years: "6 years", desc: "Branching strategies, CI/CD", category: "tools", icon: <Wrench /> },
  { name: "Vercel", level: 97, years: "4 years", desc: "Edge functions, preview deploys", category: "tools", icon: <Wrench /> },
  { name: "DigitalOcean", level: 88, years: "3 years", desc: "Droplets, App Platform, DBaaS", category: "tools", icon: <Wrench /> },
]

const categories = [
  { id: "all", label: "All Skills", icon: <Sparkle /> },
  { id: "web", label: "Web Dev", icon: <Code /> },
  { id: "design", label: "UI/UX", icon: <Palette /> },
  { id: "db", label: "Databases", icon: <Database /> },
  { id: "ai", label: "AI & Automation", icon: <Brain /> },
  { id: "tools", label: "Tools", icon: <Wrench /> },
]

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredSkills = activeCategory === "all" 
    ? allSkills 
    : allSkills.filter(s => s.category === activeCategory)

  return (
    <section className="py-32 bg-gradient-to-b from-black via-[#0a0a0f] to-black min-h-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-[#FFB84D] to-orange-500 bg-clip-text text-transparent mb-6">
            My Skills & Expertise
          </h1>
          <p className="text-xl text-gray-400">Interactive showcase of technical and creative mastery</p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-[#FFB84D] to-orange-500 text-black shadow-2xl shadow-orange-500/30'
                  : 'bg-white/10 backdrop-blur border border-white/20 text-gray-300 hover:bg-white/20'
              }`}
            >
              {cat.icon}
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Skills Grid - Radial Charts */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredSkills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative"
            >
              {/* Tooltip */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur border border-orange-500/50 rounded-2xl px-6 py-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                <p className="font-bold text-orange-400">{skill.name}</p>
                <p className="text-sm text-gray-300">{skill.years} • {skill.desc}</p>
              </div>

              {/* Radial Chart Card */}
              <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-orange-500/50 transition-all shadow-2xl">
                <div className="relative w-32 h-32 mx-auto mb-6">
                  {/* SVG Radial Progress */}
                  <svg className="w-32 h-32 -rotate-90 transform">
                    <circle cx="64" cy="64" r="56" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - skill.level / 100) }}
                      transition={{ duration: 2, delay: i * 0.1 }}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFB84D" />
                        <stop offset="100%" stopColor="#ff6b35" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-[#FFB84D]">{skill.level}%</span>
                  </div>
                </div>

                {/* Skill Name + Icon */}
                <div className="text-center">
                  <div className="text-4xl mb-3">{skill.icon}</div>
                  <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                  <p className="text-sm text-gray-400 mt-2">{skill.years}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bonus: Soft Skills Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 text-center"
        >
          <h2 className="text-4xl font-bold text-[#FFB84D] mb-12">Soft Skills & Languages</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {["Problem Solving", "Team Leadership", "Communication", "Time Management", "English (Fluent)", "Amharic (Native)"].map((soft, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="px-8 py-4 bg-gradient-to-r from-orange-500/20 to-pink-500/20 backdrop-blur border border-orange-500/30 rounded-full text-orange-300 font-medium"
              >
                {soft}
              </motion.span>
            ))}
          </div>

          
        </motion.div>



        {/* CERTIFICATES SECTION – Add this at the very end of your Skills.jsx */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-40 mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-center mb-20 bg-gradient-to-r from-[#FFB84D] to-orange-600 bg-clip-text text-transparent">
            Certifications & Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
            {[
              {
                name: "Meta Front-End Developer Professional Certificate",
                issuer: "Coursera • Meta",
                date: "2024",
                desc: "9-course specialization covering React, UI/UX, Bootstrap, Git, and career prep",
                link: "https://coursera.org/share/your-meta-cert-id",
                credentialId: "ABC123XYZ"
              },
              {
                name: "Next.js & React - The Complete Guide",
                issuer: "Udemy • Maximilian Schwarzmüller",
                date: "2024",
                desc: "Advanced Next.js 14 (App Router), Server Components, Authentication, Prisma",
                link: "https://ude.my/UC-xxxxxxxx-xxxx",
                credentialId: "UC-XXXX-XXXX"
              },
              {
                name: "The Complete JavaScript Course 2024",
                issuer: "Udemy • Jonas Schmedtmann",
                date: "2023",
                desc: "From zero to expert: ES6+, async/await, OOP, projects & algorithms",
                link: "https://ude.my/UC-yyyyyyyy-yyyy",
                credentialId: "UC-YYYY-YYYY"
              },
              {
                name: "Responsive Web Design",
                issuer: "freeCodeCamp",
                date: "2023",
                desc: "HTML5, CSS3, Flexbox, Grid, 5 real projects",
                link: "https://freecodecamp.org/cert/responsive-web-design",
                credentialId: "FCC-RWD-2023"
              },
              {
                name: "Odoo 17 Technical Training",
                issuer: "Odoo S.A.",
                date: "2024",
                desc: "Custom module development, XML views, Python models, server actions",
                link: "https://odoo.com/certificates/riham-awol",
                credentialId: "ODOO-17-TECH"
              },
              {
                name: "Google IT Automation with Python",
                issuer: "Coursera • Google",
                date: "2024",
                desc: "Python, Git, automation scripts, troubleshooting, Bash",
                link: "https://coursera.org/share/google-python-cert",
                credentialId: "GOOG-PYTHON-2024"
              },
            ].map((cert, i) => (
              <motion.a
                key={i}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -15 }}
                className="group block"
              >
                <div className="relative h-full bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-[#FFB84D]/60 transition-all duration-500 overflow-hidden">
                  {/* Gold Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFB84D]/0 via-[#FFB84D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-[#FFB84D] group-hover:text-white transition-colors">
                        {cert.name}
                      </h3>
                      <span className="text-4xl rotate-12 group-hover:rotate-0 transition-transform">Certificate</span>
                    </div>

                    <p className="text-gray-300 text-sm mb-2">{cert.issuer}</p>
                    <p className="text-orange-400 font-medium mb-4">{cert.date}</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {cert.desc}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 uppercase tracking-wider
                        bg-white/5 px-3 py-1 rounded-full">
                        {cert.credentialId}
                      </span>
                      <span className="text-[#FFB84D] font-bold flex items-center gap-2">
                        View Certificate
                        <ArrowRight weight="bold" className="group-hover:translate-x-2 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Optional: Add More Button */}
          <div className="text-center mt-16">
            <p className="text-gray-400 text-lg">
              More certifications available upon request
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
     