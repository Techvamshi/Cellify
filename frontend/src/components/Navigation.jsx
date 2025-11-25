    import React, { useEffect, useState } from 'react'

    const Navigation = () => {
      const [isTop, setIsTop] = useState(true)

      useEffect(() => {
        const handleScroll = () => {
          setIsTop(window.scrollY === 0)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
      }, [])

      const scrollToCalculator = () => {
        document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' })
      }

      return (
        <nav className="sticky top-0 z-50">

          <div className="relative flex justify-center py-4">

            {/* Background ONLY at top */}
            <div
              className={`
                absolute inset-0 -z-10 transition-all duration-500
                ${isTop ? 'bg-green-300' : 'bg-transparent'}
              `}
            />

            {/* Nav container */}
            <div
              className="
                backdrop-blur-xl bg-white/70
                shadow-lg border border-white/30
                rounded-full px-8 py-3
                flex items-center justify-between
                w-[92%] md:w-[70%] lg:w-[60%]
              "
            >

              {/* Logo */}
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-700 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-xl">💰</span>
                </div>
                <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Cellify
                </span>
              </div>

              {/* Links */}
              <div className="hidden md:flex space-x-6">
                <a href="#how-it-works" className="text-gray-700 hover:text-purple-600 font-medium transition">
                  How It Works
                </a>
                <a href="#brands" className="text-gray-700 hover:text-purple-600 font-medium transition">
                  Brands
                </a>
                <a href="#testimonials" className="text-gray-700 hover:text-purple-600 font-medium transition">
                  Reviews
                </a>
                <a href="#faq" className="text-gray-700 hover:text-purple-600 font-medium transition">
                  FAQ
                </a>
              </div>

              {/* CTA Button */}
              <button
                onClick={scrollToCalculator}
                className="
                  bg-gradient-to-r from-purple-600 to-pink-500
                  text-white px-6 py-2
                  rounded-full font-semibold shadow-md
                  hover:scale-105 transition
                "
              >
                Sell Now
              </button>

            </div>
          </div>
        </nav>
      )
    }

    export default Navigation
