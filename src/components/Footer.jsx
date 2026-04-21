import { Link } from 'react-router-dom'
import { GithubLogo, LinkedinLogo, Envelope, Phone, MapPin } from 'phosphor-react'

export default function Footer() {
  return (
    <footer className="w-full bg-[#0a0a0a] text-white py-16 border-t border-white/5">
      {/* This container prevents horizontal scroll and centers content */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Grid: 1 col on mobile → 2 on tablet → 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Column 1: Logo & About */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-[#C08B5C]">Riham Awol Hassen</h3>
              <p className="text-sm text-gray-500 mt-2 italic">Turning ideas into intelligent digital experiences.</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Passionate developer building elegant, high-performance web apps with React, Next.js, and AI-powered solutions.
            </p>
          </div>

          {/* Column 2: Information */}
          <div className="flex flex-col">
            <h4 className="text-[#FFEC9E] font-semibold text-lg mb-6">Information</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/about" className="hover:text-[#FFEC9E] transition">About Me</Link></li>
              <li><Link to="/skills" className="hover:text-[#FFEC9E] transition">My Services</Link></li>
              <li><Link to="/projects" className="hover:text-[#FFEC9E] transition">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFEC9E] transition">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Helpful Links */}
          <div className="flex flex-col">
            <h4 className="text-[#FFEC9E] font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/faq" className="hover:text-[#FFEC9E] transition">FAQ</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#FFEC9E] transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#FFEC9E] transition">Terms & Condition</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFEC9E] transition">Support</Link></li>
            </ul>
          </div>

          {/* Column 4: Get in Touch & Socials */}
          <div className="flex flex-col">
            <h4 className="text-[#FFEC9E] font-semibold text-lg mb-6">Get in Touch</h4>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#FFEC9E] transition cursor-pointer">
                <Phone size={18} className="text-[#FFEC9E]" />
                <span>+251 970 64 66 44</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#FFEC9E] transition cursor-pointer">
                <Envelope size={18} className="text-[#FFEC9E]" />
                <span>rihamha1920@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#FFEC9E] transition cursor-pointer">
                <MapPin size={18} className="text-[#FFEC9E]" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>

            <div className="flex gap-6 mt-auto">
              <a href="https://github.com/Riham-Awol" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFEC9E] transition"><GithubLogo size={26} weight="fill" /></a>
              <a href="https://linkedin.com/in/riham-awol" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFEC9E] transition"><LinkedinLogo size={26} weight="fill" /></a>
              <a href="mailto:rihamha1920@gmail.com" className="text-gray-400 hover:text-[#FFEC9E] transition"><Envelope size={26} weight="fill" /></a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar - Always centered */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© 2025 Riham Awol Hassen. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-8 text-sm">
            <Link to="/privacy-policy" className="hover:text-[#FFEC9E] transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#FFEC9E] transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}


// import { GithubLogo, LinkedinLogo, Envelope, Phone, MapPin } from 'phosphor-react'

// export default function Footer() {
//   return (
//     <footer className="w-full bg-[#F8F0E5] text-[#102C57] py-16 mt-32">
//       <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

//           {/* Column 1: Logo & About */}
//           <div className="space-y-8">
//             <div>
//               <h3 className="text-2xl font-bold text-[#102C57]">Riham Hassan</h3>
//               <p className="text-sm text-[#102C57]/70 mt-1">
//                 Full-Stack Developer & AI Engineer
//               </p>
//             </div>

//             <div>
//               <h4 className="font-semibold text-lg mb-4 text-[#102C57]">
//                 About Me
//               </h4>
//               <p className="text-sm leading-relaxed text-[#102C57]/70">
//                 Passionate developer building elegant, high-performance web apps with React, Next.js, and AI-powered solutions.
//               </p>

//               <div className="space-y-3 mt-6">
//                 <div className="flex items-center gap-3 text-sm text-[#102C57]/70">
//                   <Phone size={18} className="text-[#102C57]" />
//                   <span>+251 9•• ••• •••</span>
//                 </div>

//                 <div className="flex items-center gap-3 text-sm text-[#102C57]/70">
//                   <Envelope size={18} className="text-[#102C57]" />
//                   <span>riham.dev@example.com</span>
//                 </div>

//                 <div className="flex items-center gap-3 text-sm text-[#102C57]/70">
//                   <MapPin size={18} className="text-[#102C57]" />
//                   <span>Addis Ababa, Ethiopia</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Column 2: Information */}
//           <div>
//             <h4 className="font-semibold text-lg mb-6 text-[#102C57]">Information</h4>
//             <ul className="space-y-4 text-sm text-[#102C57]/70">
//               {['About Me', 'My Services', 'Portfolio', 'Blog', 'Testimonials'].map((item) => (
//                 <li 
//                   key={item} 
//                   className="hover:text-[#102C57] transition cursor-pointer"
//                 >
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Column 3: Helpful Links */}
//           <div>
//             <h4 className="font-semibold text-lg mb-6 text-[#102C57]">Helpful Links</h4>
//             <ul className="space-y-4 text-sm text-[#102C57]/70">
//               {['Services', 'Support', 'Terms & Condition', 'Privacy Policy', 'FAQ'].map((item) => (
//                 <li 
//                   key={item} 
//                   className="hover:text-[#102C57] transition cursor-pointer"
//                 >
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Column 4: Subscribe */}
//           <div className="space-y-6">
//             <div>
//               <h4 className="font-semibold text-lg mb-4 text-[#102C57]">
//                 Subscribe for Updates
//               </h4>
//               <p className="text-sm text-[#102C57]/70">
//                 Get updates on new projects, tutorials, and free resources.
//               </p>
//             </div>

//             <form className="flex flex-col sm:flex-row gap-3">
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="w-full px-5 py-3 rounded-lg 
//                   bg-[#F5F5F5] text-[#102C57] border border-[#DFD7BF]
//                   placeholder-[#102C57]/50 
//                   focus:outline-none focus:border-[#DAC0A3] transition"
//               />

//               <button
//                 className="bg-[#102C57] text-[#F8F0E5] font-bold 
//                 px-8 py-3 rounded-lg hover:bg-[#0d224a] transition"
//               >
//                 Subscribe
//               </button>
//             </form>

//             <div className="flex gap-6 pt-4">
//               <a href="#" className="text-[#102C57]/70 hover:text-[#102C57] transition">
//                 <GithubLogo size={26} weight="fill" />
//               </a>
//               <a href="#" className="text-[#102C57]/70 hover:text-[#102C57] transition">
//                 <LinkedinLogo size={26} weight="fill" />
//               </a>
//               <a href="#" className="text-[#102C57]/70 hover:text-[#102C57] transition">
//                 <Envelope size={26} weight="fill" />
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="mt-16 pt-8 border-t border-[#DFD7BF] text-center text-sm text-[#102C57]/70">
//           <p>© 2025 Riham Awol Hassan. All rights reserved.</p>

//           <div className="mt-4 flex justify-center gap-8 text-sm">
//             <span className="hover:text-[#102C57] transition cursor-pointer">Privacy Policy</span>
//             <span className="hover:text-[#102C57] transition cursor-pointer">Terms of Service</span>
//           </div>
//         </div>

//       </div>
//     </footer>
//   )
// }
