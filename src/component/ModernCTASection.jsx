import React from "react";
import { motion } from "framer-motion";

const ModernCTASection = () => {
  return (
    <section className="py-20 bg-indigo-600 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-bold text-white mb-4"
        >
          আপনার সার্ভিস এখনই বুক করুন!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-indigo-100 text-lg md:text-xl mb-8"
        >
          পেশাদার ও বিশ্বস্ত সার্ভিস প্রোভাইডাররা আপনার জন্য প্রস্তুত
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="/book"
          className="inline-block bg-pink-500 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-pink-600 transition"
        >
          সার্ভিস বুক করুন
        </motion.a>
      </div>

      {/* Tailwind custom animation for background blobs */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 8s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default ModernCTASection;
