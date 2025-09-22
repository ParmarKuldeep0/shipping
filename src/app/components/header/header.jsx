'use client'
import Link from "next/link";
import React, { useState, useEffect } from "react";

const Header = ({ topBlackPages = [] }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [currentPath, setCurrentPath] = useState("");

  useEffect(() => {
    setCurrentPath(window.location.pathname);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollThreshold = 50;

      setIsScrolled(currentScrollY > scrollThreshold);
      setIsVisible(currentScrollY <= lastScrollY || currentScrollY < scrollThreshold);

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const isTopBlack = topBlackPages.includes(currentPath);

  const linkClass = (path) => {
    const isActive = currentPath === path;
    return `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-300 ${
      isActive
        ? "bg-black text-white"
        : isScrolled
        ? "text-gray-300 hover:bg-gray-700 hover:text-white"
        : isTopBlack
        ? "text-black hover:bg-gray-200"
        : "text-white hover:bg-white/10"
    }`;
  };

  const subLinkClass = (path) =>
    `block px-4 py-2 text-sm transition-colors duration-200 ${
      currentPath === path
        ? "bg-black text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  const mobileLinkClass = (path) => {
    const isActive = currentPath === path;
    return `block rounded-md px-3 py-2 text-base font-medium ${
      isActive
        ? "bg-black text-white"
        : isScrolled
        ? "text-gray-300 hover:bg-gray-700 hover:text-white"
        : isTopBlack
        ? "text-black hover:bg-gray-200"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;
  };

  const mobileSubLinkClass = (path) =>
    `block rounded-md px-3 py-2 text-sm ${
      currentPath === path
        ? "bg-black text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full transition-all duration-300 z-50 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${isScrolled ? "bg-gray-800 shadow-md" : isTopBlack ? "bg-white shadow-sm" : "bg-transparent"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className={`text-xl font-bold ${isScrolled ? "text-white" : isTopBlack ? "text-black" : "text-white"}`}>
              LOGO
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/" className={linkClass("/")}>Home</Link>
            <Link href="/about" className={linkClass("/about")}>About</Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                    : isTopBlack
                    ? "text-black hover:bg-gray-200"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Services
              </button>
              <div className="absolute hidden group-hover:block bg-gray-800 mb-3 rounded-md shadow-lg z-10 min-w-[200px]">
                <Link href="/services/custom-clearance" className={subLinkClass("/services/custom-clearance")}>Custom Clearance</Link>
                <Link href="/services/freight-forwarding" className={subLinkClass("/services/freight-forwarding")}>Freight Forwarding</Link>
                <Link href="/services/transportation" className={subLinkClass("/services/transportation")}>Transportation</Link>
                <Link href="/services/warehousing" className={subLinkClass("/services/warehousing")}>Warehousing</Link>
                <Link href="/services/chartering" className={subLinkClass("/services/chartering")}>Chartering</Link>
              </div>
            </div>

            <Link href="/contact" className={linkClass("/contact")}>Contact</Link>

            <Link href="/contact">
              <button className={`rounded-md px-4 py-2 text-sm font-medium ${isScrolled || isTopBlack ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-blue-600 hover:bg-blue-50"}`}>
                Get a Quote
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Link href="/contact">
              <button className={`rounded-md px-3 py-1 text-sm font-medium ${isScrolled || isTopBlack ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-blue-600 hover:bg-blue-50"}`}>
                Quote
              </button>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md transition-colors duration-300 ${
                isScrolled ? "text-gray-400 hover:text-white hover:bg-gray-700" : isTopBlack ? "text-black hover:bg-gray-200" : "text-white hover:bg-white/10"
              } focus:outline-none`}
            >
              {!isMobileMenuOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`${isScrolled ? "bg-gray-800" : isTopBlack ? "bg-white" : "bg-gray-900/95"} md:hidden transition-all duration-300`}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/" className={mobileLinkClass("/")} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link href="/about" className={mobileLinkClass("/about")} onClick={() => setIsMobileMenuOpen(false)}>About</Link>

            {/* Services Dropdown */}
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`w-full text-left rounded-md px-3 py-2 text-base font-medium ${isScrolled ? "text-gray-300 hover:bg-gray-700 hover:text-white" : isTopBlack ? "text-black hover:bg-gray-200" : "text-gray-300 hover:bg-gray-700 hover:text-white"}`}
              >
                Services
                <svg
                  className={`ml-1 h-4 w-4 inline-block transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              {isServicesOpen && (
                <div className="pl-4 mt-1 space-y-1">
                  <Link href="/services/custom-clearance" className={mobileSubLinkClass("/services/custom-clearance")} onClick={() => setIsMobileMenuOpen(false)}>Custom Clearance</Link>
                  <Link href="/services/freight-forwarding" className={mobileSubLinkClass("/services/freight-forwarding")} onClick={() => setIsMobileMenuOpen(false)}>Freight Forwarding</Link>
                  <Link href="/services/transportation" className={mobileSubLinkClass("/services/transportation")} onClick={() => setIsMobileMenuOpen(false)}>Transportation</Link>
                  <Link href="/services/warehousing" className={mobileSubLinkClass("/services/warehousing")} onClick={() => setIsMobileMenuOpen(false)}>Warehousing</Link>
                  <Link href="/services/chartering" className={mobileSubLinkClass("/services/chartering")} onClick={() => setIsMobileMenuOpen(false)}>Chartering</Link>
                </div>
              )}
            </div>

            <Link href="/contact" className={mobileLinkClass("/contact")} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <Link href="/contact">
              <button className={`w-full text-left rounded-md px-3 py-2 text-base font-medium ${isScrolled || isTopBlack ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-blue-600 hover:bg-blue-50"}`}>
                Get a Quote
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
