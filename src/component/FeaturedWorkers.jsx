import React from "react";
import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";

const workers = [
  {
    name: "Rahim Uddin",
    role: "ইলেকট্রিশিয়ান",
    rating: 4.9,
    location: "ঢাকা",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Karim Mia",
    role: "প্লাম্বার",
    rating: 4.8,
    location: "চট্টগ্রাম",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Sabbir Hossain",
    role: "AC মেকানিক",
    rating: 5.0,
    location: "ঢাকা",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Nusrat Jahan",
    role: "ক্লিনিং সার্ভিস",
    rating: 4.7,
    location: "খুলনা",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const FeaturedWorkers = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Title */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-bold">
            সেরা সার্ভিস প্রোভাইডার
          </h2>
          <p className="text-gray-500 mt-2">
            অভিজ্ঞ ও বিশ্বস্ত কর্মীদের খুঁজুন
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {workers.map((worker, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-gray-50 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              {/* Image */}
              <img
                src={worker.image}
                alt={worker.name}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-lg">
                  {worker.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {worker.role}
                </p>

                {/* Rating */}
                <div className="flex items-center mt-2 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="ml-1 text-gray-700 text-sm">
                    {worker.rating}
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-center text-gray-500 text-sm mt-1">
                  <MapPin size={14} />
                  <span className="ml-1">{worker.location}</span>
                </div>

                {/* Button */}
                <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-full hover:bg-indigo-700 transition">
                  প্রোফাইল দেখুন
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWorkers;
