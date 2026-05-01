import React from "react";
import { motion } from "framer-motion";
import { Users, ShieldCheck, Clock, HeartHandshake } from "lucide-react";

const stats = [
  { number: "৫০০+", label: "সফল সার্ভিস" },
  { number: "১০০+", label: "দক্ষ টেকনিশিয়ান" },
  { number: "২৪/৭", label: "কাস্টমার সাপোর্ট" },
  { number: "৯৮%", label: "সন্তুষ্ট গ্রাহক" },
];

const features = [
  {
    icon: ShieldCheck,
    title: "বিশ্বস্ত সার্ভিস",
    description: "আমরা যাচাইকৃত ও দক্ষ সার্ভিস প্রোভাইডার দিয়ে কাজ করাই।",
  },
  {
    icon: Clock,
    title: "দ্রুত সেবা",
    description: "আপনার বুকিং অনুযায়ী দ্রুত সময়ে সার্ভিস পৌঁছে দেওয়া হয়।",
  },
  {
    icon: Users,
    title: "দক্ষ টিম",
    description: "অভিজ্ঞ টেকনিশিয়ান ও সাপোর্ট টিম সবসময় প্রস্তুত।",
  },
  {
    icon: HeartHandshake,
    title: "গ্রাহক সন্তুষ্টি",
    description: "আমাদের প্রধান লক্ষ্য হলো সহজ, নিরাপদ ও মানসম্মত সেবা।",
  },
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* Hero */}
      <section className="relative py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto text-center"
        >
          <span className="inline-block bg-indigo-100 text-indigo-600 px-5 py-2 rounded-full font-medium mb-5">
            আমাদের সম্পর্কে
          </span>

          <h1 className="text-3xl md:text-6xl font-bold text-gray-900 mb-6">
            আপনার ঘরের সকল সার্ভিস এখন এক জায়গায়
          </h1>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            আমরা একটি আধুনিক হোম সার্ভিস প্ল্যাটফর্ম, যেখানে আপনি সহজেই
            ইলেকট্রিশিয়ান, প্লাম্বার, AC সার্ভিস, পেইন্টিং, রিপেয়ারসহ
            প্রয়োজনীয় সার্ভিস বুক করতে পারবেন।
          </p>
        </motion.div>

        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute top-16 left-8 w-24 h-24 bg-indigo-200 rounded-full blur-2xl opacity-60"
        />

        <motion.div
          animate={{ y: [0, 18, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="absolute bottom-10 right-8 w-32 h-32 bg-purple-200 rounded-full blur-2xl opacity-60"
        />
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-md p-6 text-center"
            >
              <h3 className="text-3xl font-bold text-indigo-600 mb-2">
                {item.number}
              </h3>
              <p className="text-gray-600">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-md p-8"
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              আমাদের লক্ষ্য
            </h2>

            <p className="text-gray-600 leading-8">
              আমাদের লক্ষ্য হলো ঘরের প্রয়োজনীয় সার্ভিসগুলোকে আরও সহজ,
              নির্ভরযোগ্য ও সময়সাশ্রয়ী করা। আপনি যেন কয়েক ক্লিকেই আপনার
              প্রয়োজনীয় সার্ভিস বুক করতে পারেন, সেটাই আমাদের প্রধান উদ্দেশ্য।
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-indigo-600 rounded-3xl shadow-xl p-8 text-white"
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              কেন আমাদের বেছে নেবেন?
            </h2>

            <p className="leading-8 text-indigo-100">
              আমরা দ্রুত বুকিং, অভিজ্ঞ সার্ভিস প্রোভাইডার, স্বচ্ছ মূল্য এবং
              নির্ভরযোগ্য কাস্টমার সাপোর্ট নিশ্চিত করি। আপনার সময় ও নিরাপত্তা
              আমাদের কাছে সবচেয়ে গুরুত্বপূর্ণ।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-3">
            আমাদের বিশেষত্ব
          </h2>
          <p className="text-gray-500">
            সহজ বুকিং, দক্ষ টিম এবং নির্ভরযোগ্য সার্ভিস
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-md p-6 text-center hover:shadow-xl transition"
              >
                <div className="mx-auto bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mb-5">
                  <Icon className="w-8 h-8 text-indigo-600" />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl"
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            আপনার প্রয়োজনীয় সার্ভিস বুক করুন আজই
          </h2>

          <p className="text-indigo-100 mb-7">
            সহজ, দ্রুত এবং নির্ভরযোগ্য হোম সার্ভিস এখন আপনার হাতের মুঠোয়।
          </p>

          <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            সার্ভিস দেখুন
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutUs;