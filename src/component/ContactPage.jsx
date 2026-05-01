import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "ফোন",
    value: "+880 1234-567890",
  },
  {
    icon: Mail,
    title: "ইমেইল",
    value: "support@example.com",
  },
  {
    icon: MapPin,
    title: "ঠিকানা",
    value: "ঢাকা, বাংলাদেশ",
  },
  {
    icon: Clock,
    title: "সময়",
    value: "সকাল ৯টা - রাত ৯টা",
  },
];

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      <section className="relative py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto text-center"
        >
          <span className="inline-block bg-indigo-100 text-indigo-600 px-5 py-2 rounded-full font-medium mb-5">
            যোগাযোগ করুন
          </span>

          <h1 className="text-3xl md:text-6xl font-bold text-gray-900 mb-6">
            আমরা সবসময় আপনার পাশে আছি
          </h1>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            আপনার যেকোনো প্রশ্ন, বুকিং সমস্যা বা সার্ভিস সংক্রান্ত সহায়তার জন্য
            আমাদের সাথে যোগাযোগ করুন।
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

      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-5"
          >
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="bg-white rounded-3xl shadow-md p-6 flex items-center gap-4"
                >
                  <div className="bg-indigo-100 w-14 h-14 rounded-full flex items-center justify-center">
                    <Icon className="w-7 h-7 text-indigo-600" />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-gray-600">{item.value}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 md:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-indigo-600" />
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold">
                  মেসেজ পাঠান
                </h2>
                <p className="text-gray-500">
                  আমরা দ্রুত আপনার সাথে যোগাযোগ করবো
                </p>
              </div>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  আপনার নাম
                </label>
                <input
                  type="text"
                  placeholder="আপনার নাম লিখুন"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  ফোন নম্বর
                </label>
                <input
                  type="text"
                  placeholder="ফোন নম্বর লিখুন"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  ইমেইল
                </label>
                <input
                  type="email"
                  placeholder="ইমেইল লিখুন"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  বিষয়
                </label>
                <input
                  type="text"
                  placeholder="বিষয় লিখুন"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">
                  আপনার মেসেজ
                </label>
                <textarea
                  rows="5"
                  placeholder="আপনার মেসেজ লিখুন"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:border-indigo-500 transition resize-none"
                ></textarea>
              </div>

              <div className="md:col-span-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full md:w-auto bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  পাঠিয়ে দিন
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-md overflow-hidden"
        >
          <div className="bg-indigo-600 p-6 text-white">
            <h2 className="text-2xl md:text-3xl font-bold">
              আমাদের লোকেশন
            </h2>
            <p className="text-indigo-100">
              ঢাকা, বাংলাদেশ
            </p>
          </div>

          <div className="h-72 bg-gray-200 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <p className="text-gray-600">
                এখানে Google Map embed করতে পারবেন
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default ContactPage;