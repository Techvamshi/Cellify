import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      initial: 'A',
      name: 'Aarav Sharma',
      rating: '★★★★★',
      comment: '"Sold my iPhone 12 in 30 minutes! Got ₹5,000 more than local shops. Amazing service!"',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      initial: 'P',
      name: 'Priya Patel',
      rating: '★★★★★',
      comment: '"Free pickup from home, instant payment. What more could you ask for? Highly recommended!"',
      gradient: 'from-blue-500 to-green-500'
    },
    {
      initial: 'R',
      name: 'Rohit Kumar',
      rating: '★★★★★',
      comment: '"The entire process was transparent and quick. Got ₹8,200 for my old Samsung phone!"',
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Loved By <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Thousands</span>
          </h2>
          <p className="text-gray-600 text-lg">See what our happy customers are saying</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold mr-4`}>
                  {testimonial.initial}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-yellow-400">{testimonial.rating}</div>
                </div>
              </div>
              <p className="text-gray-600">{testimonial.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials