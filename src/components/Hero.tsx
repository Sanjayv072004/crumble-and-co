'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [counters, setCounters] = useState({
    menuItems: 0,
    beverages: 0,
    years: 0,
    customers: 0,
  });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      const menuItemsInterval = setInterval(() => {
        setCounters((prev) => {
          if (prev.menuItems >= 50) {
            clearInterval(menuItemsInterval);
            return prev;
          }
          return { ...prev, menuItems: prev.menuItems + 1 };
        });
      }, interval);

      const beveragesInterval = setInterval(() => {
        setCounters((prev) => {
          if (prev.beverages >= 15) {
            clearInterval(beveragesInterval);
            return prev;
          }
          return { ...prev, beverages: prev.beverages + 1 };
        });
      }, interval);

      const yearsInterval = setInterval(() => {
        setCounters((prev) => {
          if (prev.years >= 10) {
            clearInterval(yearsInterval);
            return prev;
          }
          return { ...prev, years: prev.years + 1 };
        });
      }, interval);

      const customersInterval = setInterval(() => {
        setCounters((prev) => {
          if (prev.customers >= 10000) {
            clearInterval(customersInterval);
            return prev;
          }
          return { ...prev, customers: prev.customers + 167 };
        });
      }, interval);

      return () => {
        clearInterval(menuItemsInterval);
        clearInterval(beveragesInterval);
        clearInterval(yearsInterval);
        clearInterval(customersInterval);
      };
    }
  }, [isInView]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-start md:items-center justify-center overflow-hidden pt-24 pb-12 md:pt-0 md:pb-0"
      suppressHydrationWarning
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80)',
        }}
      />

      {/* Warm Overlay */}
      <div className="absolute inset-0 bg-primary opacity-50" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-secondary mb-4 md:mb-6 leading-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]">
            <span className="block sm:inline">Baked With Love,</span>{' '}
            <span className="block sm:inline">Served With Joy</span>
          </h1>
          <p className="font-lato text-base sm:text-lg md:text-xl lg:text-2xl text-secondary mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">
            Artisan cakes, pastries & signature beverages crafted fresh every morning
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 md:mb-12">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <button
                onClick={() => scrollToSection('menu')}
                suppressHydrationWarning
                className="w-full sm:w-auto bg-secondary text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-full font-lato font-bold hover:bg-accent transition-colors duration-300"
              >
                Explore Menu
              </button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <button
                onClick={() => scrollToSection('order')}
                suppressHydrationWarning
                className="w-full sm:w-auto bg-primary text-secondary px-6 sm:px-8 py-3 sm:py-4 rounded-full font-lato font-bold hover:bg-accent transition-colors duration-300"
              >
                Order Now
              </button>
            </motion.div>
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            className="inline-block bg-accent text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-lato text-sm sm:text-base font-bold mb-8 md:mb-12"
          >
            Fresh Baked Daily 🥐
          </motion.div>
        </motion.div>

        {/* Counter Strip */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          <div className="bg-secondary bg-opacity-90 p-4 sm:p-6 rounded-xl shadow-lg">
            <div className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
              {counters.menuItems}+
            </div>
            <div className="font-lato text-sm sm:text-base text-text">Menu Items</div>
          </div>
          <div className="bg-secondary bg-opacity-90 p-4 sm:p-6 rounded-xl shadow-lg">
            <div className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
              {counters.beverages}+
            </div>
            <div className="font-lato text-sm sm:text-base text-text">Signature Beverages</div>
          </div>
          <div className="bg-secondary bg-opacity-90 p-4 sm:p-6 rounded-xl shadow-lg">
            <div className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
              {counters.years}+
            </div>
            <div className="font-lato text-sm sm:text-base text-text">Years Baking</div>
          </div>
          <div className="bg-secondary bg-opacity-90 p-4 sm:p-6 rounded-xl shadow-lg">
            <div className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
              {counters.customers.toLocaleString()}+
            </div>
            <div className="font-lato text-sm sm:text-base text-text">Happy Customers</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
