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
import ModernFooter from "./ModernFooter";
import Navbar from "./Navber";

const services = [
  {
    name: "ইলেকট্রিশিয়ান",
    icon: Zap,
    description: "বাসা, অফিস বা দোকানের সকল ইলেকট্রিক কাজের জন্য অভিজ্ঞ টেকনিশিয়ান।",
    includes: ["সুইচ/সকেট রিপেয়ার", "ফ্যান/লাইট ইনস্টলেশন", "ওয়্যারিং সমস্যা সমাধান"],
    price: "৳৩০০ থেকে শুরু",
    time: "৩০ মিনিট - ২ ঘন্টা",
    availability: "সপ্তাহে ৭ দিন",
  },
  {
    name: "প্লাম্বার",
    icon: Droplet,
    description: "পাইপ লাইন, পানির লিকেজ, বাথরুম ফিটিংস ও অন্যান্য প্লাম্বিং সার্ভিস।",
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
];

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
    <Navbar></Navbar>
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">

        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          সকল সার্ভিস
        </h1>

        <p className="text-gray-500 mb-12">
          আপনার প্রয়োজন অনুযায়ী সার্ভিস নির্বাচন করুন
        </p>

        {/* Bigger Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedService(service)}
                className="bg-white rounded-3xl shadow-md p-8 cursor-pointer hover:shadow-xl transition text-left"
              >
                <div className="bg-indigo-100 w-16 h-16 flex items-center justify-center rounded-full mb-4">
                  <Icon className="w-8 h-8 text-indigo-600" />
                </div>

                <h3 className="text-xl font-bold mb-2">
                  {service.name}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>

                <p className="text-indigo-600 font-semibold">
                  {service.price}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* SAME MODAL REUSE */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-8"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4"
              >
                <X />
              </button>

              <h2 className="text-2xl font-bold mb-4">
                {selectedService.name}
              </h2>

              <p className="mb-4">{selectedService.description}</p>

              <ul className="mb-4">
                {selectedService.includes.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>

              <p className="font-bold">{selectedService.price}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
    <ModernFooter></ModernFooter>
    </>
  );
  
};

export default ServicesPage;