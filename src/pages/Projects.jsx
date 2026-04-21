// import { motion } from 'framer-motion'
// import { ArrowSquareOut, GithubLogo } from 'phosphor-react'

// const projects = [
//   {
//     title: "Pluvia Notes",
//     desc: "A minimalist, full-stack note-taking app with real-time sync, encryption, and beautiful design.",
//     stack: ["Next.js", "MySQL", "Prisma", "Tailwind CSS"],
//     live: "#",
//     code: "#"
//   },
//   {
//     title: "AutoGlass Manager",
//     desc: "Complete inventory & sales management system for car windshield shops with analytics dashboard.",
//     stack: ["Next.js", "Node.js", "MySQL", "Tailwind", "Chart.js"],
//     live: "#",
//     code: "https://github.com/Riham-Awol/inventory-management-web-app.git"
//   },
//   {
//     title: "Hotel ERP Lite",
//     desc: "Modular hotel management system integrating Odoo backend with a modern React frontend.",
//     stack: ["Odoo 17", "React", "PostgreSQL", "Tailwind"],
//     live: "#",
//     code: "#"
//   },
// ]

// export default function Projects() {
//   return (
//     <section className="py-32 bg-[#4E1F00]">
//       <div className="max-w-7xl mx-auto px-8">
//         <motion.h1
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-5xl md:text-7xl font-bold text-[#FEBA17] text-center mb-20"
//         >
//           Featured Projects
//         </motion.h1>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
//           {projects.map((p, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 60 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.2 }}
//               whileHover={{ y: -20, scale: 1.03 }}
//               className="group relative"
//             >
//               <div className="bg-gradient-to-br from-[#74512D]/40 to-[#4E1F00] rounded-3xl overflow-hidden border-2 border-[#FEBA17]/30 hover:border-[#FEBA17] transition-all duration-500 shadow-2xl">
//                 <div className="h-64 bg-gradient-to-br from-[#FEBA17]/20 to-[#74512D]/20 flex items-center justify-center">
//                   <p className="text-4xl font-bold text-[#F8F4E1]/40">{p.title.slice(0, 2)}</p>
//                 </div>
//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-[#FEBA17] mb-3">{p.title}</h3>
//                   <p className="text-[#F8F4E1]/90 mb-6 leading-relaxed">{p.desc}</p>
//                   <div className="flex flex-wrap gap-2 mb-8">
//                     {p.stack.map(s => (
//                       <span key={s} className="text-xs bg-[#FEBA17]/20 text-[#FEBA17] px-3 py-1 rounded-full font-medium">
//                         {s}
//                       </span>
//                     ))}
//                   </div>
//                   <div className="flex gap-6">
//                     <a href={p.live} className="flex items-center gap-2 text-[#FEBA17] hover:underline">
//                       <ArrowSquareOut size={20} /> Live
//                     </a>
//                     <a href={p.code} className="flex items-center gap-2 text-[#FEBA17] hover:underline">
//                       <GithubLogo size={20} /> Code
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }


// src/pages/Projects.jsx
import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowSquareOut, GithubLogo, X, CaretLeft, CaretRight, Sparkle } from 'phosphor-react'
import { Link } from 'react-router-dom'

const projects = [
  {
    id: 1,
    title: "Pluvia Notes",
    desc: "A minimalist, encrypted note-taking app with real-time sync, dark mode, and offline support. Built with performance and privacy in mind.",
    longDesc: "End-to-end encrypted notes with seamless sync across devices. Features markdown support, tags, search, and a beautiful minimal UI that feels like magic.",
    category: "fullstack",
    stack: ["Next.js 14", "Prisma", "MySQL", "Tailwind", "Zod", "NextAuth"],
    live: "https://pluvia-notes.vercel.app",
    code: "https://github.com/Riham-Awol/pluvia-notes",
    images: ["https://images.unsplash.com/photo-1517180105930-7e3d2e2e7c0f?w=1200", "https://images.unsplash.com/photo-1558655146-9f40138ed1cb?w=1200"],
    achievements: ["100% Lighthouse score", "Offline-first PWA", "AES-256 encryption"],
    challenges: "Implementing real-time sync without WebSockets using optimistic updates and conflict resolution"
  },
  {
    id: 2,
    title: "AutoGlass Manager",
    desc: "Complete inventory & sales management system for car windshield shops with real-time analytics and automated reporting.",
    longDesc: "Full-featured ERP-style dashboard with barcode scanning, supplier tracking, customer CRM, and automated profit reports.",
    category: "fullstack",
    stack: ["Next.js", "Node.js", "MySQL", "Chart.js", "Tailwind", "React Hook Form"],
    live: "#",
    code: "https://github.com/Riham-Awol/inventory-management-web-app",
    images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200", "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200"],
    achievements: ["Reduced manual work by 85%", "Real-time profit tracking", "Mobile-friendly for warehouse use"],
    challenges: "Handling complex inventory logic with batch tracking and damage reports"
  },
  {
    id: 3,
    title: "Hotel ERP Lite",
    desc: "Modern React frontend for Odoo 17 backend — transforming clunky ERP into a beautiful, fast hotel management system.",
    longDesc: "Rebuilt Odoo's hotel module with a custom React dashboard featuring room booking calendar, housekeeping tracker, and guest profiles.",
    category: "odoo",
    stack: ["React", "Odoo 17", "PostgreSQL", "Tailwind", "Recharts"],
    live: "#",
    code: "#",
    images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200", "https://images.unsplash.com/photo-1611892441792-ae6af465f0c7?w=1200"],
    achievements: ["8x faster than native Odoo UI", "Mobile booking for staff", "Real-time room status"],
    challenges: "Syncing React state with Odoo's ORM while maintaining real-time updates"
  },
  {
    id: 4,
    title: "AI Resume Analyzer",
    desc: "AI-powered tool that analyzes job descriptions and optimizes resumes in seconds using GPT-4.",
    longDesc: "Upload a job post and your resume → get a tailored version with keyword optimization, ATS score, and suggestions.",
    category: "ai",
    stack: ["Next.js", "OpenAI API", "Tailwind", "Vercel AI SDK", "Resend"],
    live: "https://ai-resume.rh.am",
    code: "https://github.com/Riham-Awol/ai-resume-analyzer",
    images: ["https://images.unsplash.com/photo-1581093458791-9d6c92e4e8e5?w=1200"],
    achievements: ["95% ATS pass rate", "Used by 500+ developers", "Featured on Dev.to"],
    challenges: "Balancing AI creativity with ATS compatibility"
  },
]

const categories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "odoo", label: "Odoo / ERP" },
  { id: "ai", label: "AI Tools" },
]

export default function Projects() {
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [selectedProject, setSelectedProject] = useState(null)
  const [imageIndex, setImageIndex] = useState(0)

  const filtered = projects.filter(p => 
    (filter === "all" || p.category === filter) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <>
      <section className="min-h-screen bg-gradient-to-b from-black via-[#0f0a05] to-black py-32">
        <div className="max-w-7xl mx-auto px-6">

          {/* Hero Header */}
          <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
            <h1 className="text-6xl md:text-9xl font-bold bg-gradient-to-r from-[#FFB84D] via-orange-500 to-yellow-600 bg-clip-text text-transparent">
              My Projects
            </h1>
            <p className="text-2xl text-gray-400 mt-6">Turning ideas into elegant, high-performance digital experiences</p>
          </motion.div>

          {/* Filters + Search */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-8 py-4 rounded-full font-bold transition-all ${filter === cat.id
                    ? 'bg-gradient-to-r from-[#FFB84D] to-orange-600 text-black shadow-2xl shadow-orange-500/30'
                    : 'bg-white/10 backdrop-blur border border-white/20 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="px-6 py-4 bg-white/10 backdrop-blur border border-white/20 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB84D] transition w-full md:w-96"
            />
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -20 }}
                onClick={() => { setSelectedProject(project); setImageIndex(0) }}
                className="group cursor-pointer"
              >
                <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-[#FFB84D]/60 transition-all duration-500 shadow-2xl">
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end p-8">
                    <div>
                      <p className="text-[#FFB84D] font-bold text-lg mb-2">Click to view details</p>
                      <div className="flex gap-3">
                        {project.achievements.slice(0, 2).map((a, i) => (
                          <span key={i} className="text-xs bg-orange-500/20 px-3 py-1 rounded-full text-orange-300">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Project Image Placeholder */}
                  <div className="h-64 bg-gradient-to-br from-[#FFB84D]/20 to-orange-900/20 flex items-center justify-center">
                    <div className="text-6xl font-bold text-[#FFB84D]/30">{project.title.split(' ')[0][0]}{project.title.split(' ')[1]?.[0]}</div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-[#FFB84D] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">{project.desc}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.stack.map(s => (
                        <span key={s} className="text-xs bg-[#FFB84D]/20 text-[#FFB84D] px-3 py-1 rounded-full font-medium">
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-6 text-[#FFB84D]">
                      {project.live !== "#" && (
                        <a href={project.live} onClick={e => e.stopPropagation()} className="flex items-center gap-2 hover:underline">
                          <ArrowSquareOut size={20} /> Live
                        </a>
                      )}
                      {project.code !== "#" && (
                        <a href={project.code} onClick={e => e.stopPropagation()} className="flex items-center gap-2 hover:underline">
                          <GithubLogo size={20} /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Full-Screen Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="max-w-6xl w-full max-h-full overflow-y-auto bg-gradient-to-b from-[#1a0f00] to-black rounded-3xl border border-[#FFB84D]/30 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-black/80 backdrop-blur-xl p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-4xl font-bold text-[#FFB84D]">{selectedProject.title}</h2>
                <button onClick={() => setSelectedProject(null)} className="text-white hover:text-[#FFB84D] transition">
                  <X size={32} />
                </button>
              </div>

              <div className="p-10">
                <div className="grid lg:grid-cols-2 gap-12">
                  {/* Image Gallery */}
                  <div>
                    <div className="relative rounded-2xl overflow-hidden bg-black/50">
                      <img src={selectedProject.images[imageIndex]} alt="screenshot" className="w-full" />
                      {selectedProject.images.length > 1 && (
                        <>
                          <button onClick={() => setImageIndex(Math.max(0, imageIndex - 1))} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-3 rounded-full hover:bg-black/70 transition">
                            <CaretLeft size={32} />
                          </button>
                          <button onClick={() => setImageIndex(Math.min(selectedProject.images.length - 1, imageIndex + 1))} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-3 rounded-full hover:bg-black/70 transition">
                            <CaretRight size={32} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-2xl font-bold text-[#FFB84D] mb-4">About This Project</h3>
                      <p className="text-gray-300 text-lg leading-relaxed">{selectedProject.longDesc}</p>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-[#FFB84D] mb-4">Key Achievements</h3>
                      <ul className="space-y-3">
                        {selectedProject.achievements.map((a, i) => (
                          <li key={i} className="flex items-center gap-3 text-gray-300">
                            <Sparkle className="text-[#FFB84D]" weight="fill" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedProject.challenges && (
                      <div>
                        <h3 className="text-2xl font-bold text-[#FFB84D] mb-4">Biggest Challenge</h3>
                        <p className="text-gray-400 italic">"{selectedProject.challenges}"</p>
                      </div>
                    )}

                    <div className="flex gap-6 pt-6">
                      {selectedProject.live !== "#" && (
                        <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-[#FFB84D] to-orange-600 text-black px-8 py-4 rounded-full font-bold hover:shadow-2xl hover:shadow-orange-500/50 transition flex items-center gap-3">
                          <ArrowSquareOut /> View Live
                        </a>
                      )}
                      {selectedProject.code !== "#" && (
                        <a href={selectedProject.code} target="_blank" rel="noopener noreferrer" className="border-2 border-[#FFB84D] text-[#FFB84D] px-8 py-4 rounded-full font-bold hover:bg-[#FFB84D] hover:text-black transition flex items-center gap-3">
                          <GithubLogo /> Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </section>
    </>
  )
}