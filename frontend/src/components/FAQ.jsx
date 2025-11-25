import React, { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: '🤔 How quickly will I get paid?',
      answer: 'You receive payment instantly in cash or via bank transfer as soon as our expert verifies your device during pickup.'
    },
    {
      question: '🚚 Is pickup really free?',
      answer: 'Yes! We provide completely free doorstep pickup from your home or office at your convenient time.'
    },
    {
      question: '📱 What if my phone has minor issues?',
      answer: 'We accept phones with minor issues too! The final price may vary based on the actual condition during verification.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Questions</span>
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300 cursor-pointer"
            >
              <div className="font-semibold text-lg text-gray-800 mb-2">
                {faq.question}
              </div>

              {/* Show answer only if open */}
              {openIndex === index && (
                <p className="text-gray-600 mt-2 transition-all duration-300">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
