import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import InspirationCollection from './components/InspirationCollection'
import BeautifySpace from './components/BeautifySpace'
import BrowseRange from './components/BrowseRange'
import HowItWorks from './components/HowItWorks'
import MailingList from './components/MailingList'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-bg-page font-montserrat">
      <Header />
      <Hero />
      <Features />
      <InspirationCollection />
      <BeautifySpace />
      <BrowseRange />
      <HowItWorks />
      <MailingList />
      <Footer />
    </div>
  )
}

export default App
