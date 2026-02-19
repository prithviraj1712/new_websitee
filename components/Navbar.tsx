'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-black tracking-tighter" style={{ color: '#003456' }}>
        M2M FERRIES
      </Link>
      <div className="hidden md:flex space-x-10 font-semibold text-gray-600 text-sm uppercase">
        <Link href="#schedules" className="hover:transition" style={{ color: 'inherit' }}>
          Schedules
        </Link>
        <Link href="#fleet" className="hover:transition" style={{ color: 'inherit' }}>
          Our Fleet
        </Link>
        <Link href="#experience" className="hover:transition" style={{ color: 'inherit' }}>
          M2M Experience
        </Link>
        <Link href="/contact" className="hover:transition" style={{ color: 'inherit' }}>
          Contact
        </Link>
      </div>
      <button className="text-white px-8 py-2.5 rounded-full font-bold text-xs tracking-widest hover:opacity-90 transition shadow-lg" style={{ backgroundColor: '#003456' }}>
        BOOK NOW
      </button>
    </nav>
  );
};

export default Navbar;
