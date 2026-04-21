// // src/pages/About.jsx
// import { motion } from 'framer-motion'
// import { Briefcase, GraduationCap, Code, Star } from 'phosphor-react'

// const timeline = [
//   {
//     year: "2023 – Present",
//     title: "Freelance Full-Stack Developer",
//     icon: <Briefcase size={28} weight="duotone" />,
//     desc: "Built production apps with Next.js, Node.js, MySQL • Custom Odoo 17 ERP solutions • AI automation tools",
//   },
//   {
//     year: "2022 – 2023",
//     title: "Software Development Intern",
//     icon: <Code size={28} weight="duotone" />,
//     desc: "Contributed to React/TypeScript projects • Optimized database performance • Collaborated on production features",
//   },
//   {
//     year: "2021 – 2026",
//     title: "BSc Computer Science",
//     icon: <GraduationCap size={28} weight="duotone" />,
//     desc: "Addis Ababa University • Focus: Software Engineering, AI, Web Technologies",
//   },
// ]

// export default function About() {
//   return (
//     <section className="py-32 bg-gradient-to-b from-[#4E1F00] to-[#74512D]/20 min-h-screen">
//       <div className="max-w-6xl mx-auto px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-center mb-20"
//         >
//           <h1 className="text-5xl md:text-7xl font-bold text-[#FEBA17] mb-6">About Me</h1>
//           <p className="text-xl text-[#F8F4E1]/80 max-w-3xl mx-auto leading-relaxed">
//             A passionate full-stack developer who turns ideas into elegant, intelligent digital experiences.
//           </p>
//         </motion.div>

//         {/* Photo + Bio */}
        // <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
        //   <motion.div
        //     whileHover={{ scale: 1.05 }}
        //     className="relative"
        //   >
        //     <div className="w-full aspect-square rounded-3xl overflow-hidden border-4 border-[#FEBA17]/50 shadow-2xl">
        //       <div className="w-full h-full bg-gradient-to-br from-[#FEBA17]/40 to-[#74512D]/80 flex items-center justify-center">
        //         <span className="text-9xl font-bold text-[#F8F4E1]/20 mx-auto">RH</span>
        //       </div>
        //     </div>
        //     <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#4E1F00]/60 to-transparent pointer-events-none" />
        //   </motion.div>

        //   <div className="space-y-6 text-[#F8F4E1]/90 text-lg leading-relaxed">
        //     <p>
        //       I'm a <span className="text-[#FEBA17] font-bold">Full-Stack Web Developer</span> based in Ethiopia, 
        //       specializing in modern web applications, AI integration, and scalable solutions.
        //     </p>
        //     <p>
        //       My passion lies in creating digital products that are not just functional, 
        //       but <span className="text-[#FEBA17]">visually stunning, lightning-fast, and intelligently designed</span>.
        //     </p>
        //     <p>
        //       From clean code architecture to pixel-perfect UI — I believe every detail matters.
        //     </p>
        //   </div>
        // </div>

        // {/* Beautiful Custom Timeline */}
        // <h2 className="text-4xl md:text-6xl font-bold text-[#FEBA17] text-center mb-20">My Journey</h2>
        // <div className="relative">
        //   {/* Center line */}
        //   <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#FEBA17]/30 h-full hidden md:block" />
          
        //   {timeline.map((item, i) => (
        //     <motion.div
        //       key={i}
        //       initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
        //       whileInView={{ opacity: 1, x: 0 }}
        //       transition={{ duration: 0.8, delay: i * 0.3 }}
        //       className={`relative flex items-center mb-20 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}
        //     >
        //       {/* Timeline Item */}
        //       <div className="w-full md:w-5/12 px-8">
        //         <div className="bg-[#74512D]/40 backdrop-blur-xl rounded-3xl p-8 border border-[#FEBA17]/40 hover:border-[#FEBA17] transition-all hover:shadow-2xl hover:shadow-[#FEBA17]/20">
        //           <div className="flex items-center gap-4 mb-4">
        //             <div className="p-4 bg-[#FEBA17] rounded-2xl text-[#4E1F00]">
        //               {item.icon}
        //             </div>
        //             <div>
        //               <h3 className="text-2xl font-bold text-[#FEBA17]">{item.title}</h3>
        //               <p className="text-[#F8F4E1]/70">{item.year}</p>
        //             </div>
        //           </div>
        //           <p className="text-[#F8F4E1]/90">{item.desc}</p>
        //         </div>
        //       </div>

        //       {/* Center Circle */}
        //       <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-[#FEBA17] rounded-full border-8 border-[#4E1F00] rounded-full flex items-center justify-center hidden md:flex">
        //         <Star size={28} weight="fill" className="text-[#4E1F00]" />
        //       </div>

        //       {/* Empty space for alignment */}
        //       <div className="w-full md:w-5/12" />
        //     </motion.div>
        //   ))}
        // </div>
//       </div>
//     </section>
//   )
// }


import { motion } from 'framer-motion'
import { Phone, Envelope, Code, MapPin, Download, ArrowRight, GraduationCap, Briefcase, Star, Quotes } from 'phosphor-react'
import { Link } from 'react-router-dom'
import Avatar from '../assets/updatedImage.png'

export default function About() {
  const skills = [
    { name: "React / Next.js", percent: 98 },
    { name: "Node.js & Express", percent: 92 },
    { name: "TypeScript", percent: 95 },
    { name: "Tailwind CSS", percent: 99 },
    { name: "AI & Automation", percent: 88 },
    { name: "UI/UX Design", percent: 93 },
  ]
const timeline = [
  {
    year: "2023 – Present",
    title: "Freelance Full-Stack Developer",
    icon: <Briefcase size={28} weight="duotone" />,
    desc: "Built production apps with Next.js, Node.js, MySQL • Custom Odoo 17 ERP solutions • AI automation tools",
  },
  {
    year: "2022 – 2023",
    title: "Software Development Intern",
    icon: <Code size={28} weight="duotone" />,
    desc: "Contributed to React/TypeScript projects • Optimized database performance • Collaborated on production features",
  },
  {
    year: "2021 – 2026",
    title: "BSc Computer Science",
    icon: <GraduationCap size={28} weight="duotone" />,
    desc: "Addis Ababa University • Focus: Software Engineering, AI, Web Technologies",
  },
]

  // const education = [
  //   { year: "2021 – 2026", degree: "BSc Computer Science", school: "Addis Ababa University", desc: "Major in Software Engineering • Minor in Artificial Intelligence • GPA: 3.9/4.0" },
  // ]

  const experience = [
    { year: "2023 – Present", title: "Freelance Full-Stack Developer", company: "Global Clients", desc: "Built 14+ production apps • Next.js, Node.js, MySQL • Custom Odoo ERP • AI automation workflows" },
    { year: "2022 – 2023", title: "Software Development Intern", company: "Tech Company", desc: "React/TypeScript projects • Database optimization • Production feature deployment" },
  ]

  const testimonials = [
    { name: "Ahmed K.", role: "CEO, Startup", text: "Riham delivered a stunning, high-performance app ahead of schedule. Absolute professional!", rating: 5 },
    { name: "Sara M.", role: "Product Manager", text: "Best developer I've worked with — clean code, beautiful UI, and super responsive.", rating: 5 },
    { name: "Michael T.", role: "Founder", text: "Turned my vision into reality with AI features I didn't even know were possible. 10/10!", rating: 5 },
  ]

  return (
    <section className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-pink-600 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">About Me</h1>
          {/* <p className="text-gray-400 text-lg">Home → About Me</p> */}
        </motion.div>

        {/* Hero: Avatar + Bio */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <div className="w-full aspect-square rounded-3xl overflow-hidden border-4 border-[#FEBA17]/50 shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-[#FEBA17]/40 to-[#74512D]/80 flex items-center justify-center">
                <span className="text-9xl font-bold text-[#F8F4E1]/20 mx-auto">RH</span>
              </div>
            </div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#4E1F00]/60 to-transparent pointer-events-none" />
          </motion.div>

          <div className="space-y-6 text-[#F8F4E1]/90 text-lg leading-relaxed">
            <p>
              I'm a <span className="text-[#FEBA17] font-bold">Full-Stack Web Developer</span> based in Ethiopia, 
              specializing in modern web applications, AI integration, and scalable solutions.
            </p>
            <p>
              My passion lies in creating digital products that are not just functional, 
              but <span className="text-[#FEBA17]">visually stunning, lightning-fast, and intelligently designed</span>.
            </p>
            <p>
              From clean code architecture to pixel-perfect UI — I believe every detail matters.
            </p>
          </div>
        </div>
       
        {/* Skills */}
        <div className="mb-32">
          <h2 className="text-5xl font-bold text-center mb-16 text-orange-400">My Work Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {skills.map((skill, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 text-center">
                <h3 className="text-lg font-semibold mb-4">{skill.name}</h3>
                <div className="relative h-4 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.percent}%` }} transition={{ duration: 1.5, delay: i * 0.1 }}
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 to-pink-500" />
                </div>
                <p className="mt-3 text-2xl font-bold text-orange-400">{skill.percent}%</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
         {/* Beautiful Custom Timeline */}
        <h2 className="text-4xl md:text-6xl font-bold text-[#FEBA17] text-center mb-20">My Journey</h2>
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#FEBA17]/30 h-full hidden md:block" />
          
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.3 }}
              className={`relative flex items-center mb-20 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}
            >
              {/* Timeline Item */}
              <div className="w-full md:w-5/12 px-8">
                <div className="bg-[#74512D]/40 backdrop-blur-xl rounded-3xl p-8 border border-[#FEBA17]/40 hover:border-[#FEBA17] transition-all hover:shadow-2xl hover:shadow-[#FEBA17]/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 bg-[#FEBA17] rounded-2xl text-[#4E1F00]">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#FEBA17]">{item.title}</h3>
                      <p className="text-[#F8F4E1]/70">{item.year}</p>
                    </div>
                  </div>
                  <p className="text-[#F8F4E1]/90">{item.desc}</p>
                </div>
              </div>

              {/* Center Circle */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-[#FEBA17] rounded-full border-8 border-[#4E1F00] rounded-full flex items-center justify-center hidden md:flex">
                <Star size={28} weight="fill" className="text-[#4E1F00]" />
              </div>

              {/* Empty space for alignment */}
              <div className="w-full md:w-5/12" />
            </motion.div>
          ))}
        </div>
        {/* <div className="mb-32">
          <h2 className="text-5xl font-bold text-center mb-16 text-orange-400 flex items-center justify-center gap-4">
            <GraduationCap size={48} weight="duotone" /> Education
          </h2>
          <div className="grid md:grid-cols-1 gap-10 max-w-4xl mx-auto">
            {education.map((edu, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-orange-500/30 hover:border-orange-500 transition">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={40} weight="fill" className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-orange-400">{edu.degree}</h3>
                    <p className="text-lg text-gray-300">{edu.school}</p>
                    <p className="text-sm text-gray-400 mt-2">{edu.year}</p>
                    <p className="text-gray-300 mt-4">{edu.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div> */}

        {/* Work Experience */}
        <div className="mb-32">
          <h2 className="text-5xl font-bold text-center mb-16 text-orange-400 flex items-center justify-center gap-4">
            <Briefcase professore size={48} weight="duotone" /> Work Experience
          </h2>
          <div className="space-y-10 max-w-4xl mx-auto">
            {experience.map((exp, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-orange-500/30 hover:border-orange-500 transition flex items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Briefcase size={40} weight="fill" className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-orange-400">{exp.title}</h3>
                  <p className="text-lg text-gray-300">{exp.company}</p>
                  <p className="text-sm text-gray-400">{exp.year}</p>
                  <p className="text-gray-300 mt-4">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-32">
          <h2 className="text-5xl font-bold text-center mb-16 text-orange-400">What My Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-orange-500 transition text-center">
                <Quotes size={48} className="text-orange-500 mx-auto mb-6 opacity-50" />
                <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} weight="fill" className="text-orange-400" />)}
                </div>
                <h4 className="font-bold text-orange-400">{t.name}</h4>
                <p className="text-sm text-gray-400">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>


      </div>
    </section>
  )
}