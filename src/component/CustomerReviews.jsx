import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rahim Uddin",
    comment: "একদম তাড়াতাড়ি কাজ হয়ে গেল। সার্ভিস অসাধারণ!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/21.jpg",
  },
  {
    name: "Karim Mia",
    comment: "Lagbe দিয়ে plumber খুঁজে পেয়ে কাজ অনেক সহজ হয়ে গেল।",
    rating: 4.8,
    image: "https://randomuser.me/api/portraits/men/34.jpg",
  },
  {
    name: "Nusrat Jahan",
    comment: "ক্লিনিং সার্ভিস খুব professional। আমি satisfied।",
    rating: 4.9,
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    name: "Sabbir Hossain",
    comment: "AC সার্ভিস খুব ভালো। punctual ও reliable।",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
];

const CustomerReviews = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">

        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Customer Reviews
        </h2>
        <p className="text-gray-500 mb-10">
          আমাদের গ্রাহকরা আমাদের সম্পর্কে যা বলেছেন
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <img
                src={review.image}
                alt={review.name}
                className="w-16 h-16 rounded-full object-cover mb-4"
              />
              <h3 className="font-semibold text-lg">{review.name}</h3>

              {/* Rating */}
              <div className="flex items-center mt-1 mb-2 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.round(review.rating) ? "currentColor" : "none"}
                    stroke="currentColor"
                  />
                ))}
              </div>

              <p className="text-gray-500 text-sm">{review.comment}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
