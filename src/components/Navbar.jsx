import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.jpg';

const navLinks = [
  { to: '/', label: 'หน้าแรก' },
  { to: '/about', label: 'เกี่ยวกับเรา' },
  { to: '/vision', label: 'วิสัยทัศน์' },
  { to: '/community-role', label: 'นวัตกรรม' },
  { to: '/orbit-map', label: 'เชื่อมกับเทคโนโลยี' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-40 bg-[#0b2a1c]/95 backdrop-blur-md text-white border-b border-emerald-400/15 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-[72px]">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 group"
          >
            <img
              src={logo}
              alt="Elephant Guard Logo"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg object-cover ring-1 ring-emerald-300/30 shadow-md transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white leading-none">
                Elephant Guard
              </span>
              <span className="text-[11px] text-emerald-200/80 font-normal mt-0.5 hidden sm:block">
                ร่วมแก้ปัญหาช้างกับคน เพื่ออนาคตที่ยั่งยืน
              </span>
            </div>
          </Link>

          {/* Desktop menu */}
          <ul className="hidden md:flex items-center gap-1.5">
            {navLinks.map((item) => {
              const isActive = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-200 shadow-inner ring-1 ring-emerald-400/30'
                        : 'text-emerald-50/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="เปิดเมนูนำทาง"
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-lg text-emerald-100 hover:bg-white/10 focus:outline-none cursor-pointer"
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
        <div className="md:hidden border-t border-emerald-400/15 bg-[#082015]/98 px-4 py-3">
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
                        ? 'bg-emerald-500/20 text-emerald-200'
                        : 'text-emerald-50/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
