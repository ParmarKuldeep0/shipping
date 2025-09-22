'use client'
import React, { useState, useEffect } from "react";
import "../styles/AboutPage.css";
import { Component } from "../components/ui/colorfulText";
import AboutComponent from '../components/ui/aboutComponent';
import AnimatededBackground from '../components/ui/map.jsx'
import Link from "next/link";

const Page = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [animatedItems, setAnimatedItems] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
      
      // Check if timeline items are in viewport for animation
      const items = document.querySelectorAll('.timeline-item');
      const newAnimatedItems = [];
      
      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          newAnimatedItems[index] = true;
        }
      });
      
      setAnimatedItems(newAnimatedItems);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full">
      {/* Hero Section */}
      <div className="relative w-full h-screen">
        <img
          src="/img/about/about_hero.jpg"
          alt="hero-img"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Component />
        </div>
      </div>

      {/* About Component */}
      <div className="relative z-30">
        <AboutComponent />
      </div>

      {/* Mission & Vision Section */}
      <div className="mission-vision-section py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">
          {/* Mission */}
          <div className="mission-card glass-card group p-8 rounded-xl relative overflow-hidden">
            <div className="glass-slide absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
            <div className="flex items-center mb-6 relative z-10">
              <div className="mission-icon mr-4 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800" style={{fontFamily: "Bruno Ace SC"}}>Our Mission</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed relative z-10">
              To empower businesses and individuals through innovative solutions that drive growth, foster creativity, and make a positive impact on communities worldwide. We believe in the transformative power of technology to create meaningful change.
            </p>
          </div>
          
          {/* Vision */}
          <div className="vision-card glass-card group p-8 rounded-xl relative overflow-hidden">
            <div className="glass-slide absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 transform translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
            <div className="flex items-center mb-6 relative z-10">
              <div className="vision-icon mr-4 w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800" style={{fontFamily: "Bruno Ace SC"}}>Our Vision</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed relative z-10">
              To create a future where technology and humanity converge seamlessly, enabling sustainable progress and equal opportunities for all. We envision a world where innovation serves as a bridge between dreams and reality.
            </p>
          </div>
        </div>
      </div>


      {/* Timeline Section */}
      <div className="timeline-section py-20 px-4 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
        {/* Fixed Map Background */}
         <div className="absolute inset-0 z-0">
    <AnimatededBackground className="w-full h-full" />
  </div>


        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
  <div
    className="inline-block px-6 py-4 rounded-2xl shadow-lg"
    style={{
      background: "rgba(255, 255, 255, 0.2)",   // semi-transparent
      backdropFilter: "blur(10px)",             // frosted glass blur
      WebkitBackdropFilter: "blur(10px)",       // Safari support
      border: "1px solid rgba(255, 255, 255, 0.3)"
    }}
  >
    <h2
      className="text-4xl font-bold text-gray-900 mb-4 drop-shadow-md"
      style={{ fontFamily: "Bruno Ace SC" }}
    >
      Our Journey
    </h2>
    <p className="text-gray-800 max-w-2xl mx-auto drop-shadow-sm">
      Follow our path from humble beginnings to becoming an industry leader,
      marked by significant milestones and achievements.
    </p>
  </div>
</div>


          {/* Animated Journey Path */}
          <div className="journey-path absolute left-1/2 transform -translate-x-1/2 h-full w-2 bg-gradient-to-b from-blue-400 to-purple-600 rounded-full hidden md:block"></div>

          {/* Timeline Items */}
          <div className="space-y-4 relative">
            {/* Timeline Item 1 */}
            <div className={`timeline-item flex flex-col md:flex-row items-center transition-all duration-700 ${animatedItems[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="content-left md:w-1/2 md:pr-12 md:text-right p-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
                  <div className="text-blue-600 font-semibold mb-2">2015</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{fontFamily: "Bruno Ace SC"}}>Company Founded</h3>
                  <p className="text-gray-600">Started with a small team and big dreams in a garage office, fueled by passion and determination.</p>
                </div>
              </div>

              <div className="timeline-icon relative w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 mx-4 flex items-center justify-center z-10 mb-4 md:mb-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div className="absolute w-6 h-1 bg-blue-500 right-full hidden md:block"></div>
                <div className="absolute w-6 h-1 bg-blue-500 left-full hidden md:block"></div>
              </div>

              <div className="content-right md:w-1/2 p-4"></div>
            </div>

            {/* Timeline Item 2 */}
            <div className={`timeline-item flex flex-col md:flex-row items-center transition-all duration-700 delay-150 ${animatedItems[1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="content-left md:w-1/2 p-4"></div>

              <div className="timeline-icon relative w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 mx-4 flex items-center justify-center z-10 mb-4 md:mb-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="absolute w-6 h-1 bg-purple-500 right-full hidden md:block"></div>
                <div className="absolute w-6 h-1 bg-purple-500 left-full hidden md:block"></div>
              </div>

              <div className="content-right md:w-1/2 md:pl-12 p-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                  <div className="text-purple-600 font-semibold mb-2">2017</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{fontFamily: "Bruno Ace SC"}}>First Major Client</h3>
                  <p className="text-gray-600">Secured our first enterprise client, marking a turning point in our growth and establishing our reputation.</p>
                </div>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className={`timeline-item flex flex-col md:flex-row items-center transition-all duration-700 delay-300 ${animatedItems[2] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="content-left md:w-1/2 md:pr-12 md:text-right p-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
                  <div className="text-green-600 font-semibold mb-2">2019</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{fontFamily: "Bruno Ace SC"}}> Product Launch</h3>
                  <p className="text-gray-600">Launched our flagship product, revolutionizing the industry standards and receiving widespread acclaim.</p>
                </div>
              </div>

              <div className="timeline-icon relative w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-green-700 mx-4 flex items-center justify-center z-10 mb-4 md:mb-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="absolute w-6 h-1 bg-green-500 right-full hidden md:block"></div>
                <div className="absolute w-6 h-1 bg-green-500 left-full hidden md:block"></div>
              </div>

              <div className="content-right md:w-1/2 p-4"></div>
            </div>

            {/* Timeline Item 4 */}
            <div className={`timeline-item flex flex-col md:flex-row items-center transition-all duration-700 delay-500 ${animatedItems[3] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="content-left md:w-1/2 p-4"></div>

              <div className="timeline-icon relative w-16 h-16 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 mx-4 flex items-center justify-center z-10 mb-4 md:mb-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="absolute w-6 h-1 bg-yellow-500 right-full hidden md:block"></div>
                <div className="absolute w-6 h-1 bg-yellow-500 left-full hidden md:block"></div>
              </div>

              <div className="content-right md:w-1/2 md:pl-12 p-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-100">
                  <div className="text-yellow-600 font-semibold mb-2">2021</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{fontFamily: "Bruno Ace SC"}}>Global Expansion</h3>
                  <p className="text-gray-600">Opened offices in three new countries, establishing a global presence and diversifying our talent pool.</p>
                </div>
              </div>
            </div>

            {/* Timeline Item 5 */}
            <div className={`timeline-item flex flex-col md:flex-row items-center transition-all duration-700 delay-700 ${animatedItems[4] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="content-left md:w-1/2 md:pr-12 md:text-right p-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-red-100">
                  <div className="text-red-600 font-semibold mb-2">2023</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{fontFamily: "Bruno Ace SC"}}>Present Day</h3>
                  <p className="text-gray-600">Serving clients worldwide with a team of over 200 dedicated professionals and continuously innovating.</p>
                </div>
              </div>

              <div className="timeline-icon relative w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-red-700 mx-4 flex items-center justify-center z-10 mb-4 md:mb-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="absolute w-6 h-1 bg-red-500 right-full hidden md:block"></div>
                <div className="absolute w-6 h-1 bg-red-500 left-full hidden md:block"></div>
              </div>

              <div className="content-right md:w-1/2 p-4"></div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-700 mt-15">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: "Bruno Ace SC"}}>Ready to Start Your Journey With Us?</h2>
          <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have experienced transformative results with our solutions.
          </p>
          <Link href="/contact">
          <button className="cta-button bg-white text-blue-600 font-bold py-4 px-10 rounded-full text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get Started Today
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Page;