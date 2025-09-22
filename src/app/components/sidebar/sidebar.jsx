'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Sidebar = ({ isOpen, onClose }) => {
  const pathname = usePathname(); // Get current path

  const links = [
    { href: '/services/custom-clearance', label: 'Custom Clearance', icon: 'fas fa-home' },
    { href: '/services/freight-forwarding', label: 'Freight Forwarding', icon: 'fas fa-ship' },
    { href: '/services/warehousing', label: 'Warehousing', icon: 'fas fa-route' },
    { href: '/services/transportation', label: 'Transportation', icon: 'fas fa-globe' },
    { href: '/services/chartering', label: 'Chartering', icon: 'fas fa-headset' },
  ];

  const renderLink = (link) => {
    const isActive = pathname === link.href;
    return (
      <a
        key={link.href}
        href={link.href}
        className={`flex items-center p-3 rounded-lg transition-all ${
          isActive
            ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
            : 'hover:bg-gray-100 text-gray-800'
        }`}
      >
        <span className="mr-3 w-6 text-center">
          <i className={link.icon}></i>
        </span>
        <span>{link.label}</span>
      </a>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="w-80 bg-white text-gray-800 p-6 hidden md:block shadow-lg pt-24">
        <nav className="space-y-2 mb-10">
          <div className="mb-10 flex items-center">
            <h2 className="text-xl font-bold">Side-Menu</h2>
          </div>
          {links.map(renderLink)}
        </nav>

        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
          <h3 className="font-semibold mb-2 text-blue-800">Need Help?</h3>
          <p className="text-sm text-gray-600 mb-3">
            Our shipping experts are available 24/7
          </p>
          <Link href="/contact" className="text-blue-600 hover:underline">
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            <i className="fas fa-phone-alt mr-2"></i> Contact Support
          </button>
          </Link>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        >
          <div
            className="absolute left-0 top-0 h-full w-80 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-10">
              <button onClick={onClose} className="text-gray-500">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <nav className="space-y-2 mb-10">
              <h2 className="text-xl font-bold mb-6">Side-Menu</h2>
              {links.map(renderLink)}
            </nav>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="font-semibold mb-2 text-blue-800">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-3">
                Our shipping experts are available 24/7
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                <i className="fas fa-phone-alt mr-2"></i> Contact Support
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
