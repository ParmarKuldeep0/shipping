"use client";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import Sidebar from "../../components/sidebar/sidebar";
import StatsCounter from '../../components/statsCounter/statsCounter';
import Link from 'next/link';

export default function TransportationHero() {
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
            src="/img/services/transportation.jpg"
            alt="Transportation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white text-center leading-snug" style={{ fontFamily: "Bruno Ace SC" }}>
               <span className="text-blue-400">Transportation Services</span>
            </h1>
          </div>
        </div>

        {/* Stats Section */}
        <StatsCounter service={'transportation'} />

        {/* Key Benefits & Transportation */}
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
                  Timely & Reliable Deliveries
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Fleet Tracking & Monitoring
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Cost-Effective Routes
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  Professional Drivers & Staff
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-blue-500 text-xl mr-3" />
                  24/7 Customer Support
                </li>
              </ul>
            </div>
          </div>

          {/* Transportation Content */}
          <div className="flex">
            <div className="flex-1 relative overflow-hidden p-6 rounded-2xl bg-white/30 backdrop-blur-md border border-white/40 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Bruno Ace SC" }}>
                Transportation Services
              </h2>
              <p className="text-gray-800 leading-relaxed">
                Our <strong>Transportation services</strong> ensure smooth and reliable movement of goods across cities and countries. We manage a modern fleet and optimized routes for timely delivery.
              </p>
              <p className="text-gray-800 leading-relaxed mt-4">
                From road freight to intermodal solutions, our team coordinates logistics efficiently, providing real-time updates, tracking, and end-to-end support to guarantee your shipments reach safely and on time.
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
            Ready to Move Your Goods?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Let us manage your transportation efficiently and reliably.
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
