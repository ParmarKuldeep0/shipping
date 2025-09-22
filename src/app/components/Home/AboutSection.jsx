"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
gsap.registerPlugin(ScrollTrigger);

const ShippingSection = () => {
  const counterRef = useRef(null);

  useEffect(() => {
    const counters = counterRef.current.querySelectorAll(".counter");

    counters.forEach((counter) => {
      const targetValue = parseInt(counter.getAttribute("data-value"));
      const suffix = counter.getAttribute("data-suffix") || "";

      gsap.fromTo(
        counter,
        { innerText: 0 },
        {
          innerText: targetValue,
          duration: 2,
          ease: "power1.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counterRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate: function () {
            const value = Math.floor(this.targets()[0].innerText);
            this.targets()[0].innerText = `${value}${suffix}`;
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 py-16 px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20" style={{ fontFamily: "Bruno Ace SC" }}>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Global{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
              Shipping
            </span>{" "}
            Solutions
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Fast, reliable, and efficient shipping solutions for your business
            needs across the globe
          </p>
        </div>

        {/* Main Content - Fixed alignment */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-10">
            <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl border border-slate-100 shadow-xl" >
              <h2 className="text-4xl font-bold text-slate-800 mb-8" style={{ fontFamily: "Bruno Ace SC" }}>
                Worldwide Delivery Network
              </h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                We provide comprehensive shipping services to over 200 countries
                worldwide. Our advanced logistics network ensures your packages
                arrive safely and on time, every time with real-time tracking
                and premium handling.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-blue-500 to-teal-500 p-3 rounded-xl mr-5 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xl mb-2">
                      Express Delivery
                    </h3>
                    <p className="text-slate-600">
                      Next-day and express shipping options with real-time
                      tracking
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-blue-500 to-teal-500 p-3 rounded-xl mr-5 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xl mb-2">
                      Secure Handling
                    </h3>
                    <p className="text-slate-600">
                      Advanced security measures for valuable and fragile
                      shipments
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-blue-500 to-teal-500 p-3 rounded-xl mr-5 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xl mb-2">
                      Global Network
                    </h3>
                    <p className="text-slate-600">
                      Partnerships with leading carriers in every continent
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/custom-clearance" className="mt-8">
              <button className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 text-white font-semibold py-4 px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group w-full">
                <span className="relative z-10">Explore Shipping Options</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              </Link>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full lg:w-1/2 relative mt-0">
            <div className="relative rounded-3xl overflow-hidden transform perspective-1000 rotate-y-6 hover:rotate-y-0 transition-transform duration-700 shadow-xl border border-slate-200">
              {/* Actual image integration */}
              <div className="w-full h-96 lg:h-[600px] relative rounded-3xl overflow-hidden">
                <Image
                  src="/img/about/about-section-hero.jpg"
                  alt="Modern shipping and logistics"
                  fill
                  className="rounded-3xl object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent rounded-3xl"></div>

                {/* Text overlay */}
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    Global Shipping Network
                  </h3>
                  <p className="text-blue-100">
                    Our worldwide logistics infrastructure
                  </p>
                </div>
              </div>

              {/* Animated shipping elements */}
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-teal-600 p-6 rounded-2xl shadow-xl border border-blue-500/30 animate-glow">
              <h3 className="font-bold text-white text-lg mb-2">
                24/7 Support
              </h3>
              <p className="text-blue-100 text-sm">
                Our team is always available to help
              </p>
            </div>
          </div>
        </div>
        {/* stats Grid */}
            <div
        className="flex justify-between gap-6 flex-nowrap overflow-x-auto py-4"
        ref={counterRef}
      >
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-100 text-center shadow-lg flex flex-col justify-center w-64 flex-shrink-0">
          <div
            className="text-4xl font-bold text-slate-800 mb-2 counter"
            data-value="25"
            data-suffix="+"
          >
            0
          </div>
          <div className="text-slate-600 text-sm md:text-base">
            Years Experience
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-100 text-center shadow-lg flex flex-col justify-center w-64 flex-shrink-0">
          <div
            className="text-4xl font-bold text-slate-800 mb-2 counter"
            data-value="10000"
            data-suffix="+"
          >
            0
          </div>
          <div className="text-slate-600 text-sm md:text-base">
            Containers Shipped
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-100 text-center shadow-lg flex flex-col justify-center w-64 flex-shrink-0">
          <div
            className="text-4xl font-bold text-slate-800 mb-2 counter"
            data-value="98"
            data-suffix="%"
          >
            0
          </div>
          <div className="text-slate-600 text-sm md:text-base">On-Time Rate</div>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-100 text-center shadow-lg flex flex-col justify-center w-64 flex-shrink-0">
          <div
            className="text-4xl font-bold text-slate-800 mb-2 counter"
            data-value="150"
            data-suffix="+"
          >
            0
          </div>
          <div className="text-slate-600 text-sm md:text-base">
            Countries Served
          </div>
        </div>
      </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 group hover:border-blue-300">
            <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:from-blue-200 group-hover:to-teal-200 transition-colors">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 text-xl mb-4">
              International Shipping
            </h3>
            <p className="text-slate-600">
              Seamless cross-border shipping with customs handling included and
              no hidden fees.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 group hover:border-blue-300">
            <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:from-blue-200 group-hover:to-teal-200 transition-colors">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                ></path>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 text-xl mb-4">
              Package Insurance
            </h3>
            <p className="text-slate-600">
              Full value protection for your valuable shipments with instant
              claim processing.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 group hover:border-blue-300">
            <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:from-blue-200 group-hover:to-teal-200 transition-colors">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 text-xl mb-4">
              Real-time Tracking
            </h3>
            <p className="text-slate-600">
              Monitor your shipment's journey from pickup to delivery with
              predictive analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingSection;
