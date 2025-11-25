import React from 'react'

const HowItWorks = () => {
  const steps = [
    {
      icon: 'fas fa-calculator',
      title: '1. Get Instant Quote',
      description: 'Select your phone model and condition to get the best price instantly',
      color: 'purple'
    },
    {
      icon: 'fas fa-calendar-check',
      title: '2. Schedule Pickup',
      description: 'Choose a convenient time for free doorstep pickup',
      color: 'blue'
    },
    {
      icon: 'fas fa-money-bill-wave',
      title: '3. Get Paid Instantly',
      description: 'Receive cash in hand as soon as our expert verifies your device',
      color: 'green'
    }
  ]

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            As Simple As <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">1-2-3!</span>
          </h2>
          <p className="text-gray-600 text-lg">Sell your phone in just 3 easy steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300">
              <div className={`w-20 h-20 bg-${step.color}-100 rounded-full flex items-center justify-center mx-auto mb-6`}>
                <i className={`${step.icon} text-${step.color}-600 text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks