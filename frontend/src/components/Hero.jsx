import React from "react";

const Hero = () => {
  const scrollToCalculator = () => {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-300 via-green-100 to-white text-black py-24 md:py-36">

      {/* Soft glowing orbs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/30 rounded-full blur-3xl"></div>
      <div className="absolute top-10 right-10 w-60 h-60 bg-green-100/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-white/20 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
          Your Old Phone Deserves
          <span className="bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent block mt-2">
            A New Beginning
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-6 text-gray-800 max-w-3xl mx-auto font-medium">
          ✨ Instant Quotes • 🚀 Free Pickup • 💰 Cash in Hand • 🔒 Safe & Secure
        </p>

        <p className="text-3xl md:text-4xl font-extrabold mb-14 text-amber-500 drop-shadow-sm animate-pulse">
          Get Up To 80% More Than Market Price!
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">

          <div className="px-8 py-5 rounded-3xl bg-white/40 backdrop-blur-xl shadow-lg border border-white/30 hover:scale-105 transition">
            <div className="text-4xl font-extrabold text-gray-900">50L+</div>
            <div className="text-sm text-gray-700 mt-1">Happy Customers</div>
          </div>

          <div className="px-8 py-5 rounded-3xl bg-white/40 backdrop-blur-xl shadow-lg border border-white/30 hover:scale-105 transition">
            <div className="text-4xl font-extrabold text-gray-900">1000+</div>
            <div className="text-sm text-gray-700 mt-1">Cities Served</div>
          </div>

          <div className="px-8 py-5 rounded-3xl bg-white/40 backdrop-blur-xl shadow-lg border border-white/30 hover:scale-105 transition">
            <div className="text-4xl font-extrabold text-gray-900">₹200Cr+</div>
            <div className="text-sm text-gray-700 mt-1">Paid to Sellers</div>
          </div>
        </div>

        <button
          onClick={scrollToCalculator}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg px-12 py-4 rounded-full shadow-xl hover:shadow-2xl transition transform hover:scale-110 active:scale-95"
        >
          🔥 GET INSTANT QUOTE NOW 🔥
        </button>

      </div>
    </section>
  );
};

export default Hero;
