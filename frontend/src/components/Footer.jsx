import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">💰</span>
          </div>
          <span className="text-2xl font-bold text-white">Cellify</span>
        </div>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Your trusted partner for selling used phones. Instant quotes, free pickup, and immediate payment guaranteed.
        </p>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-facebook text-2xl"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-twitter text-2xl"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-instagram text-2xl"></i>
          </a>
        </div>
        <p className="text-gray-500 text-sm">
          © 2025 Cellify. All rights reserved. | Your Phone's New Beginning Starts Here! ✨
        </p>
      </div>
    </footer>
  )
}

export default Footer