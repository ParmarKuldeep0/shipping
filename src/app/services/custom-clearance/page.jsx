"use client";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import Sidebar from "../../components/sidebar/sidebar";
import StatsCounter from '../../components/statsCounter/statsCounter';
import Link from 'next/link';

export default function CustomClearanceHero() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex">

      {/* Sidebar */}
      <div className="sidebar">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 overflow-hidden">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="md:hidden mb-6 bg-blue-600 text-white p-3 rounded-lg flex items-center shadow-md mt-15"
        >
          <i className="fas fa-bars mr-2"></i> Menu
        </button>

        {/* Hero Section */}
        <div className="relative w-full h-64 md:h-96 lg:h-[30rem] rounded-xl overflow-hidden shadow-lg my-8">
          <img
            src="/img/services/custom-clearance-hero.jpg"
            alt="Custom Clearance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white text-center leading-snug" style={{ fontFamily: "Bruno Ace SC" }}>
               <span className="text-blue-400">Custom Clearance</span>
            </h1>
          </div>
        </div>

        {/* Stats Section */}
         <StatsCounter service={"custom-clearance"}/>

        {/* Key Benefits & Custom Clearance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-12">

          {/* Key Benefits */}
          <div className="flex">
            <div
              className="flex-1 inline-block px-8 py-6 rounded-2xl shadow-lg max-w-3xl"
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
              }}
            >
              <h2
                className="text-3xl font-bold text-gray-900 mb-6 drop-shadow-md text-center"
                style={{ fontFamily: "Bruno Ace SC" }}
              >
                Key Benefits & Advantages
              </h2>

              <ul className="text-left text-gray-800 space-y-4 max-w-lg mx-auto">
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Fast & Smooth Clearance Process
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Compliance with All Regulations
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Expert Documentation Handling
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  24/7 Support & Tracking
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Minimized Delays & Hassle-Free Process
                </li>
              </ul>
            </div>
          </div>

          {/* Custom Clearance Content */}
          <div className="flex">
            <div className="flex-1 relative overflow-hidden p-6 rounded-2xl bg-white/30 backdrop-blur-md border border-white/40 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Bruno Ace SC" }}>
                Custom Clearance Services
              </h2>
              <p className="text-gray-800 leading-relaxed">
                Our <strong>Custom Clearance services</strong> ensure that your goods comply with all customs regulations and reach their destination quickly. We handle documentation, duty calculations, and approvals with precision.
              </p>
              <p className="text-gray-800 leading-relaxed mt-4">
                With our experienced team, you can avoid unnecessary delays, reduce costs, and get real-time updates on your shipments. Whether imports or exports, we make customs clearance seamless and stress-free.
              </p>

              {/* Decorative Background */}
              <div
                aria-hidden="true"
                className="absolute -left-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-tr from-blue-200 to-transparent opacity-30 transform -rotate-12 pointer-events-none"
              ></div>
              <div
                aria-hidden="true"
                className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-gradient-to-bl from-purple-200 to-transparent opacity-25 transform rotate-12 pointer-events-none"
              ></div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Bruno Ace SC" }}>
            Ready to Clear Your Cargo?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Let us simplify your customs clearance and ensure timely delivery.
          </p>
          <Link href="/contact">
  <button className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-blue-700 transition">
    Get Started Today
  </button>
</Link>
        </div>
      </div>
    </div>
  );
}
