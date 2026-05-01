import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  Zap,
  Droplet,
  Wind,
  Paintbrush,
  Home,
  X,
} from "lucide-react";

const services = [
  {
    name: "ইলেকট্রিশিয়ান",
    icon: Zap,
    description:
      "বাসা, অফিস বা দোকানের সকল ইলেকট্রিক কাজের জন্য অভিজ্ঞ টেকনিশিয়ান।",
    includes: ["সুইচ/সকেট রিপেয়ার", "ফ্যান/লাইট ইনস্টলেশন", "ওয়্যারিং সমস্যা সমাধান"],
    price: "৳৩০০ থেকে শুরু",
    time: "৩০ মিনিট - ২ ঘন্টা",
    availability: "সপ্তাহে ৭ দিন",
  },
  {
    name: "প্লাম্বার",
    icon: Droplet,
    description:
      "পাইপ লাইন, পানির লিকেজ, বাথরুম ফিটিংস ও অন্যান্য প্লাম্বিং সার্ভিস।",
    includes: ["লিকেজ রিপেয়ার", "বেসিন/কমোড ফিটিং", "পাইপ ব্লক পরিষ্কার"],
    price: "৳৪০০ থেকে শুরু",
    time: "১ - ৩ ঘন্টা",
    availability: "সকাল ৯টা - রাত ৯টা",
  },
  {
    name: "AC সার্ভিস",
    icon: Wind,
    description: "AC ইনস্টলেশন, সার্ভিসিং, গ্যাস রিফিল ও রিপেয়ার সার্ভিস।",
    includes: ["AC ক্লিনিং", "গ্যাস রিফিল", "ইনস্টলেশন/ডিসমেন্টল"],
    price: "৳৮০০ থেকে শুরু",
    time: "১ - ৪ ঘন্টা",
    availability: "প্রতিদিন",
  },
  {
    name: "রিপেয়ার",
    icon: Wrench,
    description:
      "ঘরের বিভিন্ন ইলেকট্রনিক, ফার্নিচার বা ছোটখাটো রিপেয়ার কাজের জন্য দক্ষ সার্ভিস।",
    includes: ["ফার্নিচার রিপেয়ার", "ডোর লক রিপেয়ার", "ছোট ইলেকট্রনিক সমস্যা"],
    price: "৳৩৫০ থেকে শুরু",
    time: "১ - ৩ ঘন্টা",
    availability: "সপ্তাহে ৬ দিন",
  },
  {
    name: "পেইন্টিং",
    icon: Paintbrush,
    description:
      "বাসা, অফিস বা দোকানের দেয়াল পেইন্টিং, টাচ-আপ ও কালার কনসাল্টেশন সার্ভিস।",
    includes: ["দেয়াল পেইন্টিং", "রং পরিবর্তন", "টাচ-আপ সার্ভিস"],
    price: "৳১৫০০ থেকে শুরু",
    time: "১ - ৩ দিন",
    availability: "আগাম বুকিং প্রয়োজন",
  },
  {
    name: "হোম সার্ভিস",
    icon: Home,
    description:
      "আপনার ঘরের প্রয়োজনীয় বিভিন্ন সার্ভিস এক জায়গায়, সহজ বুকিং ও নির্ভরযোগ্য টেকনিশিয়ানসহ।",
    includes: ["জেনারেল মেইনটেনেন্স", "হোম চেকআপ", "মাল্টি-সার্ভিস সাপোর্ট"],
    price: "৳৫০০ থেকে শুরু",
    time: "১ - ৪ ঘন্টা",
    availability: "সপ্তাহে ৭ দিন",
  },
];

const PopularServices = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          জনপ্রিয় সার্ভিসসমূহ
        </h2>

        <p className="text-gray-500 mb-10">
          আপনার প্রয়োজন অনুযায়ী সেরা সার্ভিস বেছে নিন
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.08, y: -5 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedService(service)}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-xl transition"
              >
                <div className="bg-indigo-100 p-4 rounded-full mb-4">
                  <Icon className="w-6 h-6 text-indigo-600" />
                </div>

                <p className="font-medium text-gray-700">{service.name}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.75, opacity: 0, y: 60 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.75, opacity: 0, y: 60 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 md:p-8 text-center"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mx-auto bg-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mb-6">
                {React.createElement(selectedService.icon, {
                  className: "w-10 h-10 text-indigo-600",
                })}
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                {selectedService.name}
              </h3>

              <p className="text-gray-600 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                {selectedService.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-sm text-gray-500">মূল্য</p>
                  <p className="font-bold text-indigo-600">
                    {selectedService.price}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-sm text-gray-500">সময়</p>
                  <p className="font-bold text-indigo-600">
                    {selectedService.time}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-sm text-gray-500">উপলভ্য</p>
                  <p className="font-bold text-indigo-600">
                    {selectedService.availability}
                  </p>
                </div>
              </div>

              <div className="text-left bg-indigo-50 rounded-2xl p-5 mb-7">
                <h4 className="font-bold text-lg mb-3">
                  এই সার্ভিসে যা থাকছে:
                </h4>

                <ul className="space-y-2 text-gray-700">
                  {selectedService.includes.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-indigo-600 text-white px-8 py-3 rounded-full hover:bg-indigo-700 transition">
                  বুকিং করুন
                </button>

                <button className="flex-1 border border-indigo-600 text-indigo-600 px-8 py-3 rounded-full hover:bg-indigo-50 transition">
                  বিস্তারিত জানুন
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PopularServices;