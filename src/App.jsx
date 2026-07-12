import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import Home from './pages/Home.jsx'
import { useTheme } from './hooks/useTheme.js'
import { useActiveSection } from './hooks/useActiveSection.js'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact']

export default function App() {
  const [loading, setLoading] = useState(true)
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Loader show={loading} />
      <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Home />
      </main>
      <Footer />
    </>
  )
}
