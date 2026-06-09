'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [counters, setCounters] = useState({
    years: 0,
    menuItems: 0,
    beverages: 0,
    customers: 0,
  });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      const yearsInterval = setInterval(() => {
        setCounters((prev) => {
          if (prev.years >= 10) {
            clearInterval(yearsInterval);
            return prev;
          }
          return { ...prev, years: prev.years + 1 };
        });
      }, interval);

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
        clearInterval(yearsInterval);
        clearInterval(menuItemsInterval);
        clearInterval(beveragesInterval);
        clearInterval(customersInterval);
      };
    }
  }, [isInView]);

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      suppressHydrationWarning
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Our Story
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12 max-w-2xl mx-auto">
          A family-owned artisan bakery serving the community with love since 2014
        </p>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="font-lato text-text leading-relaxed space-y-4">
              <p>
                Crumble & Co. started as a small family kitchen in 2014, where our grandmother's recipes came to life. What began as a passion for baking fresh bread and pastries has grown into a beloved neighborhood bakery.
              </p>
              <p>
                Every morning, our bakers arrive before dawn to craft each item from scratch using only the finest ingredients - real butter, premium chocolate, fresh fruits, and organic flour. We believe that great taste comes from great ingredients and the love that goes into every batch.
              </p>
              <p>
                Today, we continue our family tradition, serving the same recipes that made us famous while constantly innovating with new creations. Whether you're grabbing a quick croissant on your way to work or ordering a custom cake for a special celebration, we pour our heart into everything we bake.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
              alt="Our Bakery"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -right-6 bg-accent text-white p-6 rounded-xl shadow-lg">
              <p className="font-playfair text-2xl font-bold">Est. 2014</p>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
            <div className="font-playfair text-4xl font-bold text-primary mb-2">
              {counters.years}+
            </div>
            <div className="font-lato text-text">Years Baking</div>
          </div>
          <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
            <div className="font-playfair text-4xl font-bold text-primary mb-2">
              {counters.menuItems}+
            </div>
            <div className="font-lato text-text">Menu Items</div>
          </div>
          <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
            <div className="font-playfair text-4xl font-bold text-primary mb-2">
              {counters.beverages}+
            </div>
            <div className="font-lato text-text">Beverages</div>
          </div>
          <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
            <div className="font-playfair text-4xl font-bold text-primary mb-2">
              {counters.customers.toLocaleString()}+
            </div>
            <div className="font-lato text-text">Happy Customers</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
