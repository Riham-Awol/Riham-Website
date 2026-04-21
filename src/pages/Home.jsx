
// import { TypeAnimation } from 'react-type-animation'
// import { Link } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import { ArrowDown, GithubLogo, LinkedinLogo, Envelope, ArrowSquareOut } from 'phosphor-react'

// export default function Home() {
//   return (
//     <section className="min-h-screen bg-[#FFFBDA] pt-20 pb-40 overflow-hidden">
//       {/* Soft gradient overlay */}
//       <div className="absolute inset-0 bg-gradient-to-br from-[#FFEC9E]/10 via-transparent to-[#FFBF78]/5" />

//       <div className="max-w-7xl mx-auto px-8 relative z-10">

//         {/* HERO - SIDE BY SIDE */}
//         <div className="grid lg:grid-cols-2 gap-16 items-center py-20">
//           {/* Left: Wide Rectangle Photo + Badge */}
//           <motion.div
//             initial={{ opacity: 0, x: -80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//             className="relative"
//           >
//             <div className="relative inline-block">
//               {/* Wide Rectangle Portrait */}
//               <div className="w-full max-w-2xl aspect-[16/10] rounded-3xl overflow-hidden border-8 border-white shadow-2xl">
//                 <div className="w-full h-full bg-gradient-to-br from-[#FFEC9E]/60 via-[#FFBF78]/40 to-white flex items-center justify-center">
//                   <span className="text-9xl font-bold text-white/30 tracking-wider">RIHAM</span>
//                 </div>
//               </div>

//               {/* Available Badge */}
//               <div className="absolute -top-6 -right-6 bg-[#FFEC9E] text-[#4E1F00] px-8 py-4 rounded-full font-bold text-lg shadow-xl border-4 border-white flex items-center gap-3">
//                 <span className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></span>
//                 Available for Work
//               </div>
//             </div>
//           </motion.div>

//           {/* Right: Text Content */}
//           <motion.div
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//             className="space-y-10"
//           >
//             <div>
//               <h1 className="text-6xl lg:text-8xl font-bold text-[#333] leading-tight">
//                 Riham Awol Hassan
//               </h1>

//               <div className="text-4xl lg:text-6xl text-[#C08B5C] font-light mt-6 h-24">
//                 <TypeAnimation
//                   sequence={[
//                     'Full-Stack Developer',
//                     2500,
//                     'AI Solutions Engineer',
//                     2500,
//                     'Modern Web Architect',
//                     2500,
//                   ]}
//                   wrapper="span"
//                   speed={40}
//                   repeat={Infinity}
//                 />
//               </div>

//               <p className="text-xl lg:text-2xl text-[#333]/80 mt-8 max-w-2xl leading-relaxed">
//                 I build elegant, high-performance web applications with <strong>Next.js</strong>, <strong>React</strong>, 
//                 <strong> Tailwind CSS</strong>, and <strong>AI-powered workflows</strong>. 
//                 Turning ideas into beautiful, intelligent digital experiences.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-6">
//               <Link
//                 to="/projects"
//                 className="bg-[#FFEC9E] text-[#333] px-12 py-6 rounded-full text-xl font-bold hover:shadow-2xl hover:shadow-[#FFEC9E]/60 transition flex items-center gap-3"
//               >
//                 View My Work <ArrowSquareOut size={28} weight="bold" />
//               </Link>
//               <Link
//                 to="/contact"
//                 className="bg-white text-[#333] border-2 border-[#FFEC9E] px-12 py-6 rounded-full text-xl font-bold hover:bg-[#FFEC9E] hover:text-white transition"
//               >
//                 Hire Me
//               </Link>
//             </div>

//             {/* Social Icons */}
//             <div className="flex gap-8 text-4xl">
//               <a href="https://github.com/riham-dev" className="text-[#333] hover:text-[#FFEC9E] transition"><GithubLogo weight="fill" /></a>
//               <a href="https://linkedin.com/in/riham-hassan" className="text-[#333] hover:text-[#FFEC9E] transition"><LinkedinLogo weight="fill" /></a>
//               <a href="mailto:riham.dev@example.com" className="text-[#333] hover:text-[#FFEC9E] transition"><Envelope weight="fill" /></a>
//             </div>
//           </motion.div>
//         </div>

//         {/* QUICK STATS */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 my-32">
//           {[
//             { num: "14+", label: "Projects" },
//             { num: "60+", label: "Happy Clients" },
//             { num: "1.7K", label: "GitHub Stars" },
//             { num: "4.9 stars", label: "Rating" },
//           ].map((s, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.15 }}
//               className="bg-white rounded-3xl py-10 text-center shadow-xl border border-[#FFEC9E]/30"
//             >
//               <h3 className="text-5xl font-bold text-[#FFEC9E]">{s.num}</h3>
//               <p className="text-[#333]/70 mt-2">{s.label}</p>
//             </motion.div>
//           ))}
//         </div>

//         {/* MINI PROJECTS, SKILLS, TESTIMONIALS — SAME AS BEFORE BUT WITH NEW COLORS */}
//         <div className="my-32">
//           <h2 className="text-5xl lg:text-7xl font-bold text-center text-[#C08B5C] mb-16">Featured Projects</h2>
//           <div className="grid md:grid-cols-3 gap-10">
//             {[
//               { title: "AutoGlass Manager", desc: "Full inventory & sales system", link: "https://github.com/Riham-Awol/inventory-management-web-app" },
//               { title: "Pluvia Notes", desc: "Encrypted minimalist app" },
//               { title: "Hotel ERP Pro", desc: "Odoo + React dashboard" },
//             ].map((p, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ y: -12 }}
//                 className="bg-white rounded-3xl overflow-hidden shadow-xl border border-[#FFEC9E]/40"
//               >
//                 <div className="h-48 bg-gradient-to-br from-[#FFEC9E]/30 to-[#FFBF78]/20"></div>
//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-[#333]">{p.title}</h3>
//                   <p className="text-[#333]/70 mt-3">{p.desc}</p>
//                   {p.link && <a href={p.link} className="text-[#FFEC9E] mt-4 inline-block font-medium">View →</a>}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>

//         {/* Add your skills, experience, testimonials from previous version here with same new colors if you want — or keep scrolling! */}
        
//         {/* FINAL CTA */}
//         <div className="text-center py-32">
//           <h2 className="text-6xl lg:text-8xl font-bold text-[#C08B5C] mb-10">
//             Let's Build Something Beautiful
//           </h2>
//           <Link
//             to="/contact"
//             className="bg-[#FFEC9E] text-[#333] px-20 py-8 rounded-full text-3xl font-bold hover:shadow-2xl hover:shadow-[#FFEC9E]/70 transition inline-block"
//           >
//             Start a Project
//           </Link>
//         </div>

//         <motion.div
//           animate={{ y: [0, 15, 0] }}
//           transition={{ repeat: Infinity, duration: 2 }}
//           className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#FFEC9E]/50"
//         >
//           <ArrowDown size={48} />
//         </motion.div>
//       </div>
//     </section>
//   )
// }



import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, GithubLogo, LinkedinLogo, Envelope, ArrowRight } from 'phosphor-react'
import Sticker from '../assets/updatedImage.png' // Your hijabi cartoon

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="min-h-screen bg-black text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-orange-900 opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Hi, I'm Riham <span className="text-[#FFB84D]">Awol</span> Hassen
                </h1>

                <div className="text-2xl lg:text-4xl font-light text-[#FFB84D] mt-4 h-20">
                  <TypeAnimation
                    sequence={[
                      'Full-Stack Developer',
                      2000,
                      'AI Engineer',
                      2000,
                      'Modern Web Architect',
                      2000,
                    ]}
                    speed={50}
                    repeat={Infinity}
                  />
                </div>

                <p className="text-lg text-gray-300 mt-6 max-w-xl leading-relaxed">
                  I build elegant, high-performance web applications using <strong>Next.js</strong>, <strong>React</strong>, 
                  <strong> Tailwind CSS</strong>, and <strong>AI-powered workflows</strong>. 
                  Turning ideas into intelligent digital experiences from Addis Ababa.
                </p>
              </div>

              <div className="flex flex-wrap gap-5">
                <Link
                  to="/projects"
                  className="bg-[#FFB84D] text-black px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-[#FFB84D]/50 transition flex items-center gap-3"
                >
                  View My Work <ArrowRight size={20} weight="bold" />
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-[#FFB84D] text-[#FFB84D] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#FFB84D] hover:text-black transition"
                >
                  Hire Me
                </Link>
              </div>

              <div className="flex gap-6 text-3xl">
                <a href="https://github.com/Riham-Awol" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB84D] transition"><GithubLogo weight="fill" /></a>
                <a href="https://linkedin.com/in/riham-awol" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB84D] transition"><LinkedinLogo weight="fill" /></a>
                <a href="mailto:rihamha1920@gmail.com" className="hover:text-[#FFB84D] transition"><Envelope weight="fill" /></a>
              </div>
            </motion.div>

            {/* Right: Sticker + Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative flex justify-center"
            >
              <img src={Sticker} alt="Riham" className="w-96 h-96 object-contain drop-shadow-2xl" />

              {/* Available Badge */}
              <div className="absolute -top-4 -right-4 bg-[#FFB84D] text-black px-6 py-3 rounded-full font-bold text-base shadow-2xl flex items-center gap-2 animate-pulse">
                <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                Available for Work
              </div>

              {/* Floating Stats */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -left-8 top-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full w-28 h-28 flex flex-col items-center justify-center"
              >
                <span className="text-2xl font-bold text-[#FFB84D]">14+</span>
                <span className="text-[10px] text-gray-300">Projects</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="absolute -right-12 bottom-6 bg-purple-600/30 backdrop-blur-md border border-purple-400/50 rounded-full w-32 h-32 flex flex-col items-center justify-center"
              >
                <span className="text-3xl font-bold text-purple-300">4.9★</span>
                <span className="text-[10px] text-gray-300">Rating</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Down */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ArrowDown size={48} className="text-[#FFB84D]/60" />
          </motion.div>
        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl lg:text-7xl font-bold text-[#FFB84D] mb-20">My Expertise</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { skill: "React", percent: "98%", color: "from-cyan-500 to-blue-600" },
              { skill: "Next.js", percent: "95%", color: "from-gray-300 to-gray-500" },
              { skill: "TypeScript", percent: "92%", color: "from-blue-400 to-blue-700" },
              { skill: "Tailwind", percent: "97%", color: "from-teal-400 to-cyan-600" },
              { skill: "Node.js", percent: "88%", color: "from-green-400 to-emerald-600" },
              { skill: "AI Tools", percent: "90%", color: "from-purple-500 to-pink-600" },
              { skill: "Figma", percent: "93%", color: "from-orange-400 to-red-600" },
              { skill: "Git", percent: "99%", color: "from-orange-500 to-red-700" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} blur-xl opacity-50 group-hover:opacity-80 transition`}></div>
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:scale-110 transition">
                  <div className="text-5xl font-bold text-white mb-2">{item.percent}</div>
                  <div className="text-gray-300 font-medium">{item.skill}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST PROJECTS */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl lg:text-7xl font-bold text-center text-[#FFB84D] mb-20">Latest Projects</h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "AutoGlass Manager", desc: "Full inventory & sales system", img: "bg-gradient-to-br from-blue-600 to-purple-700" },
              { title: "Pluvia Notes", desc: "Encrypted minimalist notes", img: "bg-gradient-to-br from-green-600 to-teal-700" },
              { title: "Hotel ERP Pro", desc: "Odoo + React dashboard", img: "bg-gradient-to-br from-orange-600 to-red-700" },
            ].map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -15 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-[#FFB84D]/50 transition"
              >
                <div className={`h-64 ${p.img} flex items-center justify-center`}>
                  <div className="bg-white/20 backdrop-blur-md border-4 border-dashed border-white/40 rounded-3xl w-48 h-64"></div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#FFB84D]">{p.title}</h3>
                  <p className="text-gray-400 mt-3">{p.desc}</p>
                  <a href="#" className="text-[#FFB84D] mt-6 inline-block hover:underline">View Project →</a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/projects" className="text-[#FFB84D] text-xl hover:underline">
              See all projects →
            </Link>
          </div>
        </div>
      </section>


    </>
  )
}

