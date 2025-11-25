import React, { useState, useEffect } from 'react'
import PhoneCalculator from './components/PhoneCalculator'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Footer from './components/Footer'

function App() {
  const [brands, setBrands] = useState([])

  useEffect(() => {
    fetchBrands()
  }, [])

  const fetchBrands = async () => {
    try {
      const response = await fetch('/api/brands')
      const data = await response.json()
      setBrands(data.brands)
    } catch (error) {
      console.error('Error fetching brands:', error)
    }
  }

  return (
    <div className="bg-gray-50">
        <Navigation />
      <div className="bg-gradient-to-b from-green-300 via-green-100 to-white min-h-screen">

          <Hero />
       </div>
      <section id="brands">
          <PhoneCalculator brands={brands} />
      </section>

      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App