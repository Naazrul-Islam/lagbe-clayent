import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const Hero = () => {
  const [location, setLocation] = useState("লোকেশন লোড হচ্ছে...");

  // 📍 Location detect (basic)
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => setLocation("ঢাকা"),
        () => setLocation("লোকেশন পাওয়া যায়নি")
      );
    }
  }, []);

  return (
    <section className="relative h-[90vh] overflow-hidden flex items-center justify-center">
      
      {/* 🎥 Video Background */}
      <video
        autoPlay
        muted
        loop
        className="absolute w-full h-full object-cover"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-2xl w-full">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-bold mb-4"
        >
          আপনার প্রয়োজন, আমাদের সমাধান
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl mb-6"
        >
          আপনার এলাকায় সেরা সার্ভিস খুঁজুন সহজেই
        </motion.p>

        {/* 🔍 Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-full flex items-center px-4 py-2 shadow-lg"
        >
          <input
            type="text"
            placeholder="কি সার্ভিস লাগবে? (যেমন: প্লাম্বার)"
            className="flex-1 outline-none text-gray-700 px-2"
          />

          <div className="text-sm text-gray-500 border-l px-3">
            📍 {location}
          </div>

          <button className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition">
            <Search size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
