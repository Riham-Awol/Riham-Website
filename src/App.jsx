import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import CursorTrail from './components/CursorTrail'
import Footer from './components/Footer'
import Banner from './components/Banner'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'

export default function App() {
  const location = useLocation()
  const showBanner = location.pathname !== '/resume'

  return (
    <>
      <CursorTrail />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
      {showBanner && <Banner />}
      <Footer />
    </>
  )
}