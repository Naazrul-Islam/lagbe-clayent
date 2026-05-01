import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../route/provider/AuthProvider";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">

            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-2xl font-bold text-indigo-600">Lagbe</a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 items-center">
              <Link to="/" className="text-gray-700 hover:text-indigo-600 transition">হোম</Link>
              <Link to="/services" className="text-gray-700 hover:text-indigo-600 transition">সার্ভিসসমূহ</Link>
              <Link to="/about" className="text-gray-700 hover:text-indigo-600 transition">আমাদের সম্পর্কে</Link>
              <Link to="/contact" className="text-gray-700 hover:text-indigo-600 transition">যোগাযোগ</Link>

              {/* Search Box */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="সার্ভিস খুঁজুন..."
                  className="pl-4 pr-10 py-1.5 border rounded-full border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
                <Search className="absolute right-3 top-2 text-gray-400 w-4 h-4" />
              </div>

              {/* Login Button */}
              {!user ? (
                <Link
                  to="/auth"
                  className="ml-4 px-4 py-1.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                >
                  লগইন
                </Link>
              ) : (
                <button
                  onClick={logout}
                  className="ml-4 px-4 py-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
                >
                  লগআউট
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white px-4 pt-4 pb-4 space-y-3 shadow-lg animate-fadeIn">
            <a href="/" className="block text-gray-700 hover:text-indigo-600">হোম</a>
            <a href="/services" className="block text-gray-700 hover:text-indigo-600">সার্ভিসসমূহ</a>
            <a href="/about" className="block text-gray-700 hover:text-indigo-600">আমাদের সম্পর্কে</a>
            <a href="/contact" className="block text-gray-700 hover:text-indigo-600">যোগাযোগ</a>

            <div className="relative">
              <input
                type="text"
                placeholder="সার্ভিস খুঁজুন..."
                className="w-full pl-4 pr-10 py-2 border rounded-full border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
            </div>

            {!user ? (
              <Link
                to="/auth"
                className="block text-center px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
              >
                লগইন
              </Link>
            ) : (
              <button onClick={logout} className="block text-center px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition">
                লগআউট
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Spacer to prevent overlap */}
      {/* <div className="h-16"></div> */}
    </>
  );
};

export default Navbar;
