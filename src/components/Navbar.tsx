'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';

const NAVBAR_HEIGHT = 80;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    setIsMobileMenuOpen(false);

    window.setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const top =
        element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }, 150);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Menu', id: 'menu' },
    { name: 'Specialties', id: 'specialties' },
    { name: 'About', id: 'about' },
    { name: 'Order', id: 'order' },
    { name: 'Contact', id: 'contact' },
  ];

  const linkColorClass = isScrolled
    ? 'text-text hover:text-primary'
    : 'text-secondary hover:text-accent';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-secondary shadow-lg'
          : 'bg-black/30 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <span className="text-3xl">🥐</span>
            <span
              className={`font-playfair text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-secondary'
              }`}
            >
              Crumble & Co.
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <motion.button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`font-lato font-medium transition-colors duration-200 ${linkColorClass}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.name}
              </motion.button>
            ))}

            <motion.button
              type="button"
              onClick={() => scrollToSection('order')}
              aria-label="View cart"
              className={`relative p-2 transition-colors duration-200 ${linkColorClass}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </motion.button>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <button
                type="button"
                onClick={() => scrollToSection('order')}
                suppressHydrationWarning
                className={`px-6 py-2 rounded-full font-lato font-medium transition-colors duration-200 ${
                  isScrolled
                    ? 'bg-primary text-secondary hover:bg-accent'
                    : 'bg-secondary text-primary hover:bg-accent hover:text-white'
                }`}
              >
                Order Now
              </button>
            </motion.div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <motion.button
              type="button"
              onClick={() => scrollToSection('order')}
              aria-label="View cart"
              className={`relative p-2 transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-secondary'
              }`}
              whileTap={{ scale: 0.9 }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </motion.button>

            <motion.button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              className={`p-2 transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-secondary'
              }`}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              whileTap={{ scale: 0.9 }}
            >
              <svg
                className="w-8 h-8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-secondary shadow-lg border-t border-black/10 relative z-50"
          >
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left font-lato text-text hover:text-primary active:text-primary transition-colors duration-200 font-medium py-3 px-2 rounded-lg"
                >
                  {link.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('order')}
                suppressHydrationWarning
                className="w-full bg-primary text-secondary px-6 py-3 rounded-full font-lato font-medium hover:bg-accent active:bg-accent transition-colors duration-200 mt-4"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
