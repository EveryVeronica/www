import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.jpg';

const navLinks = [
  { to: '/', label: 'หน้าแรก' },
  { to: '/community-role', label: 'ผลิตภัณฑ์และโซลูชัน' },
  { to: '/orbit-map', label: 'ระบบ Orbit-Map' },
  { to: '/vision', label: 'วิสัยทัศน์' },
  { to: '/about', label: 'เกี่ยวกับเรา & ทีมงาน' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-40 bg-[#081b12]/95 backdrop-blur-md text-white border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-[72px]">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 group shrink-0"
          >
            <img
              src={logo}
              alt="Elephant Guard Logo"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg object-cover ring-1 ring-[#d8a359]/45 shadow-md transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white leading-none">
                Elephant Guard
              </span>
              <span className="text-[11px] text-[#e5b775] font-normal mt-0.5 hidden sm:block">
                Smart Wildlife Early Warning &amp; 3D GIS
              </span>
            </div>
          </Link>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center gap-1">
            <ul className="flex items-center gap-1">
              {navLinks.map((item) => {
                const isActive =
                  pathname === item.to ||
                  (item.to === '/community-role' && pathname === '/products');
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-white/10 text-[#e5b775]'
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/contact"
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-bold transition ${
                pathname === '/contact'
                  ? 'bg-[#e5b775] text-[#081911]'
                  : 'eg-btn-brass shadow'
              }`}
            >
              ขอใบเสนอราคา
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="เปิดเมนูนำทาง"
            aria-expanded={isOpen}
            className="lg:hidden p-2 rounded-lg text-slate-100 hover:bg-white/10 focus:outline-none cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#07170f] px-4 py-3 space-y-2">
          <ul className="space-y-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'bg-white/10 text-[#e5b775]'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center py-2.5 rounded-xl eg-btn-brass font-bold text-sm"
          >
            ขอใบเสนอราคา / นัดสาธิตระบบ
          </Link>
        </div>
      )}
    </nav>
  );
}
