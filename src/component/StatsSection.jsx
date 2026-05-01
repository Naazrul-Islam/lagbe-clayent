import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "গ্রাহক", value: 10000, suffix: "+" },
  { label: "ওয়ার্কার", value: 500, suffix: "+" },
  { label: "Jobs সম্পন্ন", value: 1200, suffix: "+" },
  { label: "সেবা অঞ্চল", value: 50, suffix: "+" },
];

const StatCard = ({ label, value, suffix, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg flex flex-col items-center text-center hover:scale-105 hover:shadow-2xl transition-transform"
    >
      <motion.span
        initial={{ count: 0 }}
        whileInView={{ count: value }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        {({ count }) => (
          <span className="text-4xl md:text-5xl font-extrabold text-indigo-600">
            {Math.floor(count)}
            {suffix}
          </span>
        )}
      </motion.span>
      <p className="mt-2 text-gray-700 font-medium">{label}</p>
    </motion.div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          আমাদের সাফল্য
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              delay={index * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
