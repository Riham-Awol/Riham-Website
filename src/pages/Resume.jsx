// import { useRef } from 'react';
// import { Download } from 'phosphor-react';

// export default function Resume() {
//   const resumeRef = useRef();

//   const handlePrint = () => {
//     const printContent = resumeRef.current;
//     const win = window.open('', '', 'width=900,height=1000');
//     win.document.write(`
//       <html><head><title>Riham Awol Hassen - Resume</title>
//       <style>
//         body { font-family: 'Georgia', serif; padding: 40px; background: white; color: #000; line-height: 1.8; }
//         h1 { color: #FEBA17; font-size: 48px; }
//         h2 { color: #74512D; border-bottom: 3px solid #FEBA17; padding-bottom: 10px; }
//         .gold { color: #FEBA17; }
//       </style>
//       </head><body>${printContent.innerHTML}</body></html>
//     `);
//     win.document.close();
//     win.focus();
//     setTimeout(() => win.print(), 500);
//   };

//   return (
//     <section className="py-32 bg-[#74512D]/10" ref={resumeRef}>
//       <div className="max-w-4xl mx-auto px-6">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl md:text-7xl font-bold text-[#FEBA17] mb-4">Resume</h1>
//           <button onClick={handlePrint} className="inline-flex items-center gap-3 bg-[#FEBA17] text-[#4E1F00] px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition">
//             <Download size={24} /> Download PDF
//           </button>
//         </div>

//         <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-[#FEBA17]/30">
//           <h2 className="text-4xl font-bold text-[#F8F4E1] mb-8">Experience</h2>
//           <div className="space-y-8 text-[#F8F4E1]/90">
//             <div>
//               <h3 className="text-2xl font-bold text-[#FEBA17]">Freelance Full-Stack Developer</h3>
//               <p className="text-[#F8F4E1]/70">2023 – Present</p>
//               <ul className="mt-4 space-y-2 list-disc list-inside">
//                 <li>Built 10+ production apps with Next.js, Node.js, MySQL</li>
//                 <li>Custom Odoo 17 ERP solutions for hotels & retail</li>
//                 <li>AI-powered automation tools with OpenAI & LangChain</li>
//               </ul>
//             </div>
//           </div>

//           <h2 className="text-4xl font-bold text-[#F8F4E1] mt-16 mb-8">Education</h2>
//           <p className="text-2xl text-[#FEBA17]">BSc Computer Science</p>
//           <p className="text-[#F8F4E1]/80">Addis Ababa University • Expected 2026</p>

//           <h2 className="text-4xl font-bold text-[#F8F4E1] mt-16 mb-8">Skills</h2>
//           <div className="grid grid-cols-3 gap-4 text-center">
//             {["Next.js", "React", "TypeScript", "Node.js", "Tailwind", "MySQL", "Odoo", "AI Tools", "Git", "Vercel"].map(s => (
//               <span key={s} className="bg-[#FEBA17]/20 text-[#FEBA17] px-6 py-3 rounded-full font-medium">{s}</span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// import { useRef } from 'react'
// import { Download, Printer } from 'phosphor-react'

// export default function Resume() {
//   const resumeRef = useRef()

//   const handlePrint = () => {
//     const printWindow = window.open('', '', 'width=1000,height=800')
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Riham Awol Hassen - Resume</title>
//           <style>
//             body { font-family: 'Georgia', serif; padding: 60px; background: white; color: #000; line-height: 1.8; }
//             h1 { color: #FEBA17; font-size: 48px; border-bottom: 4px solid #FEBA17; padding-bottom: 10px; }
//             h2 { color: #74512D; border-bottom: 2px solid #FEBA17; padding-bottom: 8px; margin-top: 40px; }
//             .gold { color: #FEBA17; }
//             ul { padding-left: 20px; }
//           </style>
//         </head>
//         <body>
//           ${resumeRef.current.innerHTML}
//         </body>
//       </html>
//     `)
//     printWindow.document.close()
//     printWindow.focus()
//     setTimeout(() => printWindow.print(), 500)
//   }

//   return (
//     <section className="py-32 bg-[#4E1F00]" ref={resumeRef}>
//       <div className="max-w-4xl mx-auto px-8">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl md:text-7xl font-bold text-[#FEBA17] mb-4">Resume</h1>
//           <div className="flex justify-center gap-6">
//             <button onClick={handlePrint} className="flex items-center gap-3 bg-[#FEBA17] text-[#4E1F00] px-8 py-4 rounded-full font-bold hover:shadow-2xl transition">
//               <Printer size={24} /> Print / Save as PDF
//             </button>
//           </div>
//         </div>

//         <div className="bg-[#74512D]/30 backdrop-blur-xl rounded-3xl p-12 border border-[#FEBA17]/40 text-[#F8F4E1]">
//           {/* Full resume content here - same as About timeline + skills */}
//           <h2 className="text-4xl font-bold mb-8">Riham Awol Hassen</h2>
//           <p className="text-xl mb-12">Full-Stack Developer | AI Solutions Engineer</p>
//           {/* Add full experience, education, skills here */}
//         </div>
//       </div>
//     </section>
//   )
// }


 // src/pages/Resume.jsx
// import { useRef } from 'react'
// import { Download, Printer, Envelope, Phone, MapPin, LinkedinLogo, GithubLogo } from 'phosphor-react'
// import Avatar from '../assets/updatedImage.png' // Your hijabi cartoon avatar

// export default function Resume() {
//   const resumeRef = useRef()

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleDownload = () => {
//     window.print() // Browsers auto-trigger "Save as PDF" in print dialog
//   }

//   return (
//     <>
//       {/* Print-only styles */}
//       <style jsx global>{`
//         @media print {
//           body { background: white; color: black; padding: 0; margin: 0; }
//           .no-print { display: none !important; }
//           .print\\:bg-white { background: white !important; }
//           .print\\:text-black { color: black !important; }
//           .print\\:border-none { border: none !important; }
//           .print\\:shadow-none { box-shadow: none !important; }
//           .print\\:rounded-none { border-radius: 0 !important; }
//         }
//       `}</style>

//       <section className="min-h-screen bg-gradient-to-br from-black via-[#0f0a05] to-black py-20 px-6 no-print">
//         <div className="max-w-5xl mx-auto">
//           {/* Action Buttons */}
//           <div className="flex justify-center gap-6 mb-12 no-print">
//             <button
//               onClick={handleDownload}
//               className="flex items-center gap-3 bg-gradient-to-r from-[#FFB84D] to-orange-600 text-black px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-orange-500/50 transition"
//             >
//               <Download size={28} weight="bold" /> Download PDF
//             </button>
//             <button
//               onClick={handlePrint}
//               className="flex items-center gap-3 border-2 border-[#FFB84D] text-[#FFB84D] px-10 py-5 rounded-full font-bold text-xl hover:bg-[#FFB84D] hover:text-black transition"
//             >
//               <Printer size={28} weight="bold" /> Print
//             </button>
//           </div>

//           {/* Resume Content - Printable */}
//           <div
//             ref={resumeRef}
//             className="bg-[#0f0a05] rounded-3xl overflow-hidden shadow-2xl print:bg-white print:shadow-none print:rounded-none"
//           >
//             <div className="grid lg:grid-cols-3 gap-0">
//               {/* Left Sidebar - Gold & Dark */}
//               <div className="lg:col-span-1 bg-gradient-to-b from-[#FFB84D]/20 to-black p-12 text-white">
//                 {/* Avatar */}
//                 <div className="relative mb-10">
//                   <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-8 border-[#FFB84D] shadow-2xl">
//                     <img src={Avatar} alt="Riham Awol Hassen" className="w-full h-full object-cover" />
//                   </div>
//                   <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#FFB84D] text-black px-6 py-2 rounded-full font-bold text-sm">
//                     Available for Hire
//                   </div>
//                 </div>

//                 <h1 className="text-5xl font-bold text-white mb-2">Riham Awol<br />Hassan</h1>
//                 <p className="text-2xl text-[#FFB84D] mb-12">Full-Stack Developer & AI Engineer</p>

//                 {/* Contact */}
//                 <div className="space-y-6 mb-12">
//                   <div className="flex items-center gap-4">
//                     <Envelope size={24} className="text-[#FFB84D]" />
//                     <span className="text-sm">riham.dev@example.com</span>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <Phone size={24} className="text-[#FFB84D]" />
//                     <span className="text-sm">+251 9•• ••• •••</span>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <MapPin size={24} className="text-[#FFB84D]" />
//                     <span className="text-sm">Addis Ababa, Ethiopia</span>
//                   </div>
//                 </div>

//                 {/* Skills */}
//                 <h3 className="text-2xl font-bold text-[#FFB84D] mb-6">Skills</h3>
//                 <div className="space-y-6">
//                   {[
//                     { name: "React / Next.js", level: 98 },
//                     { name: "Node.js & APIs", level: 92 },
//                     { name: "TypeScript", level: 94 },
//                     { name: "Tailwind CSS", level: 99 },
//                     { name: "AI & Automation", level: 88 },
//                     { name: "UI/UX Design", level: 93 },
//                   ].map((skill) => (
//                     <div key={skill.name}>
//                       <div className="flex justify-between mb-2">
//                         <span className="text-sm font-medium">{skill.name}</span>
//                         <span className="text-[#FFB84D] text-sm">{skill.level}%</span>
//                       </div>
//                       <div className="relative w-full h-3 bg-white/10 rounded-full overflow-hidden">
//                         <div
//                           className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FFB84D] to-orange-600 rounded-full transition-all duration-1000"
//                           style={{ width: `${skill.level}%` }}
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>

               
//               </div>

//               {/* Right Column - Experience & Education */}
//               <div className="lg:col-span-2 bg-gradient-to-b from-black/50 to-black p-12 text-white print:text-black print:bg-white">
//                 {/* About */}
//                 <div className="mb-12">
//                   <h2 className="text-4xl font-bold text-[#FFB84D] mb-6 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">
//                     About Me
//                   </h2>
//                   <p className="text-lg leading-relaxed text-gray-300">
//                     Passionate Full-Stack Developer and AI Engineer with a love for building intelligent, beautiful, and scalable web applications. 
//                     Specializing in React, Next.js, Node.js, and AI-powered solutions. I turn complex problems into elegant digital experiences.
//                   </p>
//                 </div>

//                 {/* Experience */}
//                 <div className="mb-12">
//                   <h2 className="text-4xl font-bold text-[#FFB84D] mb-8 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">
//                     Experience
//                   </h2>
//                   <div className="space-y-10">
//                     <div>
//                       <h3 className="text-2xl font-bold">Freelance Full-Stack Developer</h3>
//                       <p className="text-[#FFB84D] text-lg">2023 – Present | Global Clients</p>
//                       <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
//                         <li>Built 14+ production apps with Next.js, Node.js, MySQL</li>
//                         <li>Developed custom Odoo 17 ERP modules and modern React frontends</li>
//                         <li>Integrated AI automation tools saving clients 100+ hours monthly</li>
//                       </ul>
//                     </div>
//                     <div>
//                       <h3 className="text-2xl font-bold">Software Development Intern</h3>
//                       <p className="text-[#FFB84D] text-lg">2022 – 2023 | Tech Company</p>
//                       <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
//                         <li>Contributed to React/TypeScript enterprise projects</li>
//                         <li>Optimized database queries reducing load time by 60%</li>
//                         <li>Collaborated on production feature deployments</li>
//                       </ul>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Education */}
//                 <div>
//                   <h2 className="text-4xl font-bold text-[#FFB84D] mb-8 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">
//                     Education
//                   </h2>
//                   <div>
//                     <h3 className="text-2xl font-bold">BSc Computer Science</h3>
//                     <p className="text-[#FFB84D] text-lg">Addis Ababa University</p>
//                     <p className="text-gray-400">2021 – 2026 (Expected)</p>
//                     <p className="mt-3 text-gray-300">
//                       Major in Software Engineering • Minor in Artificial Intelligence • GPA: 3.9/4.0
//                     </p>
//                   </div>
//                 </div>

//  {/* Languages */}

//                 <h3 className="text-2xl font-bold text-[#FFB84D] mt-12 mb-6">Languages</h3>
//                 <div className="space-y-6">
//                   {[
//                     { lang: "English", level: 98 },
//                     { lang: "Amharic", level: 100 },
//                     { lang: "Arabic", level: 70 },
//                   ].map((l) => (
//                     <div key={l.lang} className="text-center">
//                       <p className="text-lg font-medium mb-3">{l.lang}</p>
//                       <div className="relative w-30 h-32 mx-auto">
//                         <svg className="w-32 h-32 -rotate-90">
//                           <circle cx="64" cy="64" r="56" stroke="#333" strokeWidth="12" fill="none" />
//                           <circle
//                             cx="64"
//                             cy="64"
//                             r="56"
//                             stroke="#FFB84D"
//                             strokeWidth="12"
//                             fill="none"
//                             strokeDasharray={`${2 * Math.PI * 56}`}
//                             strokeDashoffset={`${2 * Math.PI * 56 * (1 - l.level / 100)}`}
//                             strokeLinecap="round"
//                             className="transition-all duration-1000"
//                           />
//                         </svg>
//                         <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-[#FFB84D]">
//                           {l.level}%
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>


//               </div>
//             </div>
//           </div>

//           <p className="text-center text-gray-500 mt-10 text-sm no-print">
//             Designed & built by Riham Awol Hassen © 2025
//           </p>
//         </div>
//       </section>
//     </>
//   )
// }


// src/pages/Resume.jsx
import { useRef } from 'react'
import { Download, Printer, Envelope, Phone, MapPin } from 'phosphor-react'
import Avatar from '../assets/updatedImage.png'

export default function Resume() {
  const resumeRef = useRef()

  const handlePrint = () => window.print()
  const handleDownload = () => window.print()

  const languages = [
    { name: "English", level: 98 },
    { name: "Amharic", level: 100 },
    // { name: "Arabic", level: 70 },
  ]

  return (
    <>
      <style jsx global>{`
        @media print {
          body { 
            background: white !important; 
            color: black !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          nav, footer, .no-print { display: none !important; }
          
          /* Force Side-by-Side Grid in Print */
          .resume-grid {
            display: grid !important;
            grid-template-columns: 1fr 2fr !important;
            gap: 0 !important;
          }
          
          .print\\:bg-white { background: white !important; }
          .print\\:text-black { color: black !important; }
          section { padding: 0 !important; margin: 0 !important; }
          .max-w-5xl { max-width: 100% !important; margin: 0 !important; }
        }
      `}</style>

      <section className="min-h-screen bg-gradient-to-br from-black via-[#0f0a05] to-black py-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Buttons */}
          <div className="flex justify-center gap-6 mb-12 no-print">
            <button onClick={handleDownload}
              className="flex items-center gap-3 bg-gradient-to-r from-[#FFB84D] to-orange-600 text-black px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-orange-500/50 transition">
              <Download size={28} weight="bold" /> Download PDF
            </button>
            <button onClick={handlePrint}
              className="flex items-center gap-3 border-2 border-[#FFB84D] text-[#FFB84D] px-10 py-5 rounded-full font-bold text-xl hover:bg-[#FFB84D] hover:text-black transition">
              <Printer size={28} weight="bold" /> Print
            </button>
          </div>

          {/* Resume Layout */}
          <div ref={resumeRef} className="bg-[#0f0a05] rounded-3xl overflow-hidden shadow-2xl print:bg-white print:shadow-none print:rounded-none">
            <div className="grid lg:grid-cols-3 gap-0 resume-grid">

              {/* LEFT SIDEBAR */}
              <div className="lg:col-span-1 bg-gradient-to-b from-[#FFB84D]/20 to-black p-12 text-white print:text-black print:border-r print:border-gray-200">
                <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-8 border-[#FFB84D] shadow-2xl mb-10">
                  <img src={Avatar} alt="Riham" className="w-full h-full object-cover" />
                </div>
                <div className="text-center mb-8">
                  <div className="bg-[#FFB84D] text-black px-6 py-2 rounded-full font-bold inline-block">
                    Available for Hire
                  </div>
                </div>

                <h1 className="text-5xl font-bold text-white mb-2">Riham Awol<br />Hassen</h1>
                <p className="text-2xl text-[#FFB84D] mb-12">Full-Stack Developer & AI Engineer</p>

                {/* Contact */}
                <div className="space-y-5 mb-12 text-sm">
                  <div className="flex items-center gap-4"><Envelope className="text-[#FFB84D]" size={20} /> rihamha1920@gmail.com</div>
                  <div className="flex items-center gap-4"><Phone className="text-[#FFB84D]" size={20} /> +251 970 64 66 44</div>
                  <div className="flex items-center gap-4"><MapPin className="text-[#FFB84D]" size={20} /> Addis Ababa, Ethiopia</div>
                </div>

                {/* Skills */}
                <h3 className="text-2xl font-bold text-[#FFB84D] mb-6">Technical Skills</h3>
                <div className="space-y-5">
                  {[
                    { name: "React / Next.js", level: 98 },
                    { name: "Node.js & APIs", level: 92 },
                    { name: "TypeScript", level: 94 },
                    { name: "Tailwind CSS", level: 99 },
                    { name: "AI & Automation", level: 88 },
                    { name: "UI/UX Design", level: 93 },
                  ].map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{s.name}</span>
                        <span className="text-[#FFB84D]">{s.level}%</span>
                      </div>
                      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FFB84D] to-orange-600 rounded-full transition-all duration-1000"
                          style={{ width: `${s.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="lg:col-span-2 bg-gradient-to-b from-black/50 to-black p-12 text-white print:text-black print:bg-white">
                {/* About */}
                <div className="mb-12">
                  <h2 className="text-4xl font-bold text-[#FFB84D] mb-6 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">About Me</h2>
                  <p className="text-lg leading-relaxed text-gray-300">
                    Passionate Full-Stack Developer and AI Engineer from Ethiopia. I build intelligent, beautiful, and scalable web applications using React, Next.js, Node.js, and AI tools. 
                    I love turning complex challenges into clean, elegant solutions that users love.
                  </p>
                </div>

                {/* Experience */}
                <div className="mb-12">
                  <h2 className="text-4xl font-bold text-[#FFB84D] mb-8 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">Experience</h2>
                  <div className="space-y-10">
                    <div>
                      <h3 className="text-2xl font-bold">Freelance Full-Stack Developer</h3>
                      <p className="text-[#FFB84D] text-lg">2023 – Present | Global Clients</p>
                      <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
                        <li>Delivered 14+ production apps with Next.js, Node.js, MySQL</li>
                        <li>Custom Odoo 17 ERP modules + modern React dashboards</li>
                        <li>AI automation tools saving clients 100+ hours/month</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Software Development Intern</h3>
                      <p className="text-[#FFB84D] text-lg">2022 – 2023</p>
                      <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
                        <li>React/TypeScript enterprise features</li>
                        <li>Database optimization (60% faster queries)</li>
                        <li>Production deployment & code reviews</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="mb-12">
                  <h2 className="text-4xl font-bold text-[#FFB84D] mb-8 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">Education</h2>
                  <h3 className="text-2xl font-bold">BSc Computer Science</h3>
                  <p className="text-[#FFB84D] text-lg">Addis Ababa University</p>
                  <p className="text-gray-400">2021 – 2026 (Expected) • GPA: 3.9/4.0</p>
                  <p className="mt-3 text-gray-300">Major: Software Engineering • Minor: Artificial Intelligence</p>
                </div>

                {/* LANGUAGES — NOW HORIZONTAL ON THE RIGHT */}
                <div>
                  <h2 className="text-4xl font-bold text-[#FFB84D] mb-8 pb-3 border-b-4 border-[#FFB84D]/30 inline-block">Languages</h2>
                  <div className="flex flex-wrap gap-10 justify-start">
                    {languages.map((lang) => (
                      <div key={lang.name} className="text-center">
                        <p className="text-lg font-semibold mb-4">{lang.name}</p>
                        <div className="relative w-28 h-28">
                          <svg className="w-28 h-28 -rotate-90">
                            <circle cx="56" cy="56" r="48" stroke="#333" strokeWidth="12" fill="none" />
                            <circle
                              cx="56" cy="56" r="48"
                              stroke="#FFB84D"
                              strokeWidth="12"
                              fill="none"
                              strokeDasharray={2 * Math.PI * 48}
                              strokeDashoffset={2 * Math.PI * 48 * (1 - lang.level / 100)}
                              strokeLinecap="round"
                              className="transition-all duration-1500"
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-[#FFB84D]">
                            {lang.level}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-500 mt-10 text-sm no-print">
            © 2025 Riham Awol Hassen — Built with love & code
          </p>
        </div>
      </section>
    </>
  )
}