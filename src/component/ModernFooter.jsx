import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const ModernFooter = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">

        {/* Branding */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-indigo-500">Lagbe</h2>
          <p className="text-gray-400">
            আমাদের সাথে আপনার সার্ভিস সহজ, দ্রুত এবং নিরাপদ।
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-indigo-500 transition">হোম</a></li>
            <li><a href="/services" className="hover:text-indigo-500 transition">সার্ভিসসমূহ</a></li>
            <li><a href="/about" className="hover:text-indigo-500 transition">আমাদের সম্পর্কে</a></li>
            <li><a href="/contact" className="hover:text-indigo-500 transition">যোগাযোগ</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p>Dhaka, Bangladesh</p>
          <p>+880 123 456 789</p>
          <p>support@lagbe.com</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-indigo-500 transition"><FaFacebook /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaLinkedin /></a>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Lagbe. All rights reserved.
      </div>
    </footer>
  );
};

export default ModernFooter;
 