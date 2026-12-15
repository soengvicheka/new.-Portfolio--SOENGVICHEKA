import { useState } from 'react'
import { LanguageProvider } from './hooks/useLanguage'
import { ProfilePhotoProvider } from './hooks/useProfilePhoto'
import { ProfileCvProvider } from './hooks/useProfileCv'
import Welcome from './components/Welcome'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  const [entered, setEntered] = useState(false)

  if (!entered) {
    return <Welcome onEnter={() => setEntered(true)} />
  }

  return (
    <LanguageProvider>
      <ProfilePhotoProvider>
        <ProfileCvProvider>
          <div className="portfolio-site min-h-screen">
            <Navbar />
            <main>
              <Hero />
              <Projects />
              <Skills />
              <Process />
              <About />
              <Experience />
              <Contact />
            </main>
            <Footer />
            <BackToTop />
          </div>
        </ProfileCvProvider>
      </ProfilePhotoProvider>
    </LanguageProvider>
  )
}
