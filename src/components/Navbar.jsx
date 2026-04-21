
// import { useState, useEffect } from 'react'
// import { 
//   List as MenuIcon, 
//   X as XIcon, 
//   Phone, 
//   Envelope, 
//   MapPin, 
//   User, 
//   ArrowRight 
// } from 'phosphor-react'
// import { Link, useLocation } from 'react-router-dom'
// import { motion } from 'framer-motion'


// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false)
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const location = useLocation()

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Skills', path: '/skills' },
//     { name: 'Projects', path: '/projects' },
//     { name: 'Resume', path: '/resume' },
    
//   ]

//   return (
//     <>
//       {/* Navbar */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           scrolled
//             ? 'bg-white/95 backdrop-blur-lg shadow-lg'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 lg:px-12">
//           <div className="flex items-center justify-between h-20">

//             {/* Logo */}
//             <Link to="/" className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-gradient-to-br from-[#FFEC9E] to-[#C08B5C] rounded-xl flex items-center justify-center">
//                 <span className="text-2xl font-bold text-white">R</span>
//               </div>
//               <span className={`font-bold text-xl ${scrolled ? 'text-[#C08B5C]' : 'text-white'} transition`}>
//                 Riham Hassan
//               </span>
//             </Link>

//             {/* Desktop Links */}
//             <div className="hidden lg:flex items-center gap-10">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   className={`relative font-medium transition ${
//                     location.pathname === link.path
//                       ? 'text-[#C08B5C]'
//                       : scrolled ? 'text-gray-700 hover:text-[#C08B5C]' : 'text-white/90 hover:text-white'
//                   }`}
//                 >
//                   {link.name}
//                   {location.pathname === link.path && (
//                     <motion.div
//                       layoutId="activeUnderline"
//                       className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#FFEC9E]"
//                     />
//                   )}
//                 </Link>
//               ))}
//             </div>

//             {/* Desktop Buttons */}
//             <div className="hidden lg:flex items-center gap-5">
//               <Link
//                 to="/contact"
//                 className="px-8 py-3 rounded-full font-semibold text-[#C08B5C] bg-[#FFEC9E]/20 hover:bg-[#FFEC9E] hover:text-white transition border border-[#FFEC9E]/50"
//               >
//                 Contact Me
//               </Link>
//               <Link
//                 to="/about"
//                 className="px-8 py-3 rounded-full font-semibold bg-[#C08B5C] text-white hover:bg-[#a06d45] transition flex items-center gap-2"
//               >
//                 <User weight="bold" />
//                 Get to Know Me
//               </Link>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className={`lg:hidden ${scrolled ? 'text-[#C08B5C]' : 'text-white'}`}
//             >
//               {mobileOpen ? <XIcon size={28} /> : <MenuIcon size={28} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: -300 }}
//             animate={{ opacity: mobileOpen ? 1 : 0, y: mobileOpen ? 0 : -20 }}
//             className="lg:hidden bg-white shadow-2xl border-t border-[#FFEC9E]/30"
//           >
//             <div className="px-6 py-8 space-y-6">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   onClick={() => setMobileOpen(false)}
//                   className={`block text-lg font-medium ${
//                     location.pathname === link.path ? 'text-[#C08B5C]' : 'text-gray-700'
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//               <div className="pt-6 space-y-4">
//                 <Link
//                   to="/contact"
//                   className="block w-full text-center py-4 rounded-full bg-[#FFEC9E]/20 text-[#C08B5C] font-bold border border-[#FFEC9E]"
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   Contact Me
//                 </Link>
//                 <Link
//                   to="/about"
//                   className="block w-full text-center py-4 rounded-full bg-[#C08B5C] text-white font-bold"
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   Get to Know Me
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </motion.nav>

//       {/* Spacer so content isn't hidden under fixed navbar */}
//       <div className="h-20" />
//     </>
//   )
// }

// import { useState, useEffect } from 'react'
// import { 
//   List as MenuIcon, 
//   X as XIcon,
//   User,
// } from 'phosphor-react'
// import { Link, useLocation } from 'react-router-dom'
// import { motion } from 'framer-motion'

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false)
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const location = useLocation()

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20)
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" })
//   }

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Skills', path: '/skills' },
//     { name: 'Projects', path: '/projects' },
//     { name: 'Resume', path: '/resume' },
//   ]

//   // Theme colors
//   const theme = {
//     primary: "#102C57",
//     light: "#F8F0E5",
//     beige: "#EADBC8",
//     tan: "#DAC0A3",
//     sand: "#DFD7BF",
//     white: "#F5F5F5",
//   }

//   return (
//     <>
//       {/* <motion.nav
//         initial={{ y: -80 }}
//         animate={{ y: 0 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           scrolled
//             ? 'bg-[#F8F0E5]/90 backdrop-blur-lg shadow-md'
//             : 'bg-transparent'
//         }`}
//       > */}

//         <motion.nav
//   initial={{ y: -80 }}
//   animate={{ y: 0 }}
//   className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
//     ${scrolled ? 'bg-transparent backdrop-blur-md' : 'bg-transparent'}`}
// >

//         <div className="max-w-7xl mx-auto px-6 lg:px-12">
//           <div className="flex items-center justify-between h-20">

//             {/* Logo */}
//             <Link 
//               to="/" 
//               onClick={scrollToTop}
//               className="flex items-center gap-3"
//             >
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#C08B5C]">
//                 <span className="text-2xl font-bold text-[#F8F0E5]">R</span>
//               </div>

//               <span
//                 className={`font-bold text-xl transition ${
//                   scrolled ? 'text-[#C08B5C]' : 'text-[#F8F0E5]'
//                 }`}
//               >
//                 Riham Hassan
//               </span>
//             </Link>

//             {/* Desktop Menu */}
//             <div className="hidden lg:flex items-center gap-10">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   onClick={scrollToTop}
//                   className={`relative font-medium transition ${
//                     location.pathname === link.path
//                       ? 'text-[#C08B5C]'
//                       : scrolled 
//                         ? 'text-gray-700 hover:text-[#C08B5C]' 
//                         : 'text-[#F8F0E5] hover:text-white'
//                   }`}
//                 >
//                   {link.name}

//                   {location.pathname === link.path && (
//                     <motion.div
//                       layoutId="activeUnderline"
//                       className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#DAC0A3]"
//                     />
//                   )}
//                 </Link>
//               ))}
//             </div>

//             {/* Desktop Buttons */}
//             <div className="hidden lg:flex items-center gap-5">
//               <Link
//                 to="/contact"
//                 onClick={scrollToTop}
//                 className="px-8 py-3 rounded-full font-semibold 
//                 text-[#C08B5C] bg-[#EADBC8] 
//                 hover:bg-[#DAC0A3] transition"
//               >
//                 Contact Me
//               </Link>

//               <Link
//                 to="/about"
//                 onClick={scrollToTop}
//                 className="px-8 py-3 rounded-full font-semibold 
//                 bg-[#C08B5C] text-[#F8F0E5] hover:bg-[#C08B5C] 
//                 transition flex items-center gap-2"
//               >
//                 <User weight="bold" />
//                 Get to Know Me
//               </Link>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className={`lg:hidden ${scrolled ? 'text-[#C08B5C]' : 'text-[#F8F0E5]'}`}
//             >
//               {mobileOpen ? <XIcon size={28} /> : <MenuIcon size={28} />}
//             </button>

//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="lg:hidden bg-[#F8F0E5] shadow-lg border-t border-[#DAC0A3]"
//           >
//             <div className="px-6 py-8 space-y-6">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   onClick={() => {
//                     setMobileOpen(false)
//                     scrollToTop()
//                   }}
//                   className={`block text-lg font-medium ${
//                     location.pathname === link.path 
//                       ? 'text-[#C08B5C]' 
//                       : 'text-gray-700'
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}

//               <div className="pt-6 space-y-4">
//                 <Link
//                   to="/contact"
//                   onClick={() => {
//                     setMobileOpen(false)
//                     scrollToTop()
//                   }}
//                   className="block w-full text-center py-4 rounded-full 
//                   bg-[#EADBC8] text-[#102C57] font-bold"
//                 >
//                   Contact Me
//                 </Link>

//                 <Link
//                   to="/about"
//                   onClick={() => {
//                     setMobileOpen(false)
//                     scrollToTop()
//                   }}
//                   className="block w-full text-center py-4 rounded-full 
//                   bg-[#102C57] text-[#F8F0E5] font-bold"
//                 >
//                   Get to Know Me
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </motion.nav>

//       {/* Spacer */}
//       <div className="h-20" />
//     </>
//   )
// }



import { useState, useEffect } from 'react'
import { 
  List as MenuIcon, 
  X as XIcon,
  User,
} from 'phosphor-react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Resume', path: '/resume' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
          ${scrolled ? 'bg-transparent backdrop-blur-md' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link 
              to="/" 
              onClick={scrollToTop}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#C08B5C]">
                <span className="text-2xl font-bold text-[#F8F0E5]">R</span>
              </div>

              <span
                className={`font-bold text-xl transition ${
                  scrolled ? 'text-[#C08B5C]' : 'text-[#F8F0E5]'
                }`}
              >
                Riham Awol Hassen
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={scrollToTop}
                  className={`relative font-medium transition ${
                    location.pathname === link.path
                      ? 'text-[#C08B5C]'
                      : scrolled 
                        ? 'text-[#DFD7BF] hover:text-[#C08B5C]' 
                        : 'text-[#F8F0E5] hover:text-[#DFD7BF]'
                  }`}
                >
                  {link.name}

                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#DAC0A3]"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-5">
              <Link
                to="/contact"
                onClick={scrollToTop}
                className="px-8 py-3 rounded-full font-semibold 
                text-[#C08B5C] bg-[#EADBC8] hover:bg-[#DAC0A3] transition"
              >
                Contact Me
              </Link>

              <Link
                to="/about"
                onClick={scrollToTop}
                className="px-8 py-3 rounded-full font-semibold 
                bg-[#C08B5C] text-[#F8F0E5] hover:bg-[#C08B5C]/80 
                transition flex items-center gap-2"
              >
                <User weight="bold" />
                Get to Know Me
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden ${
                scrolled ? 'text-[#C08B5C]' : 'text-[#F8F0E5]'
              }`}
            >
              {mobileOpen ? <XIcon size={28} /> : <MenuIcon size={28} />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-[#F8F0E5] shadow-lg border-t border-[#DAC0A3]"
          >
            <div className="px-6 py-8 space-y-6">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => {
                    setMobileOpen(false)
                    scrollToTop()
                  }}
                  className={`block text-lg font-medium ${
                    location.pathname === link.path 
                      ? 'text-[#C08B5C]' 
                      : 'text-[#C08B5C]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-6 space-y-4">
                <Link
                  to="/contact"
                  onClick={() => {
                    setMobileOpen(false)
                    scrollToTop()
                  }}
                  className="block w-full text-center py-4 rounded-full 
                  bg-[#EADBC8] text-[#C08B5C] font-bold"
                >
                  Contact Me
                </Link>

                <Link
                  to="/about"
                  onClick={() => {
                    setMobileOpen(false)
                    scrollToTop()
                  }}
                  className="block w-full text-center py-4 rounded-full 
                  bg-[#C08B5C] text-[#F8F0E5] font-bold"
                >
                  Get to Know Me
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Spacer */}
      <div className="h-20" />
    </>
  )
}
