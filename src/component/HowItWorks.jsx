import React from "react";
import { motion } from "framer-motion";
import { Search, UserCheck, CheckCircle } from "lucide-react";

const steps = [
  {
    title: "সার্ভিস খুঁজুন",
    description: "আপনার প্রয়োজন অনুযায়ী সার্ভিস খুঁজুন সহজে।",
    icon: Search,
    bg: "bg-indigo-100",
  },
  {
    title: "Worker নির্বাচন করুন",
    description: "বিশ্বস্ত মিস্ত্রি বা সার্ভিস প্রোভাইডার বেছে নিন।",
    icon: UserCheck,
    bg: "bg-green-100",
  },
  {
    title: "কাজ সম্পন্ন করুন",
    description: "দ্রুত, নিরাপদ এবং নির্ভরযোগ্য সার্ভিস পাবেন।",
    icon: CheckCircle,
    bg: "bg-pink-100",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          How It Works
        </h2>
        <p className="text-gray-500 mb-10">
          মাত্র 3 simple steps এ আপনার সার্ভিস বুক করুন
        </p>

        {/* Steps */}
        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition"
              >
                <div className={`p-4 rounded-full mb-4 ${step.bg}`}>
                  <Icon className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
