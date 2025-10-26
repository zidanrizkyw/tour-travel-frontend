"use client";
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo_tour.jpg'
import { useRouter, usePathname } from 'next/navigation'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  // Handle klik luar dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !event.target.closest("#menu-button")
      ) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  // Fungsi untuk handle navigasi dengan scroll
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);

    if (pathname !== '/') {
      // Jika bukan di halaman home, redirect dulu dengan hash
      router.push(`/#${sectionId}`);
    } else {
      // Jika sudah di halaman home, langsung scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle scroll setelah redirect dari halaman lain
  useEffect(() => {
    if (pathname === '/' && window.location.hash) {
      const sectionId = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => {
            window.history.replaceState(null, '', '/');
          }, 800);
        }
      }, 100);
    }
  }, [pathname]);

  return (
    <div className='flex justify-between items-center px-5 lg:px-10 py-5 bg-white shadow-md'>
      <Image 
        src={logo} 
        alt='logo' 
        width={1280} 
        height={256} 
        className='w-40 md:w-64 hover:cursor-pointer' 
        onClick={() => router.push('/')}
      />
      <div className='hidden md:flex space-x-1'>
        <a 
          href='#gallery' 
          onClick={(e) => handleNavClick(e, 'gallery')}
          className='font-semibold px-2 rounded-lg hover:text-blue-800 cursor-pointer'
        >
          Gallery
        </a>
        <a 
          href='#tour' 
          onClick={(e) => handleNavClick(e, 'tour')}
          className='font-semibold px-2 rounded-lg hover:text-blue-800 cursor-pointer'
        >
          Package
        </a>
        <a 
          href='#visa' 
          onClick={(e) => handleNavClick(e, 'visa')}
          className='font-semibold px-2 rounded-lg hover:text-blue-800 cursor-pointer'
        >
          Visa
        </a>
        <a 
          className='font-semibold px-2 rounded-lg hover:text-blue-800 cursor-pointer'
          href='#contact'
          onClick={(e) => handleNavClick(e, 'contact')}
          >
          Contact
        </a>
      </div>
      <div className='flex md:hidden' onClick={() => setMenuOpen(!menuOpen)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className=''>
          <path fill="currentColor" d="M3 8h18a1 1 0 0 0 0-2H3a1 1 0 0 0 0 2m18 8H3a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2m0-5H3a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2"/>
        </svg>
      </div>
      
      {/* Dropdown Menu Mobile */}
      {menuOpen && (
        <div ref={dropdownRef} className="absolute right-5 top-20 md:hidden bg-white shadow-lg rounded-lg flex flex-col w-40 p-2 z-50">
          <a 
            href='#gallery' 
            onClick={(e) => handleNavClick(e, 'gallery')}
            className="px-4 py-2 hover:bg-blue-300 rounded-lg hover:text-white cursor-pointer"
          >
            Gallery
          </a>
          <a 
            href='#tour' 
            onClick={(e) => handleNavClick(e, 'tour')}
            className="px-4 py-2 hover:bg-blue-300 rounded-lg hover:text-white cursor-pointer"
          >
            Package
          </a>
          <a 
            href='#visa' 
            onClick={(e) => handleNavClick(e, 'visa')}
            className="px-4 py-2 hover:bg-blue-300 rounded-lg hover:text-white cursor-pointer"
          >
            Visa
          </a>
          <a className="px-4 py-2 hover:bg-blue-300 rounded-lg hover:text-white cursor-pointer">
            Contact
          </a>
        </div>
      )}
    </div>
  )
}

export default Navbar