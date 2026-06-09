'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    rating: 5,
    review: 'The best bakery in town! Their chocolate truffle cake is absolutely divine. I order it for every special occasion now.',
  },
  {
    name: 'Rahul Mehta',
    rating: 5,
    review: 'Fresh croissants that taste just like the ones I had in Paris. The ambiance is so cozy and the staff is incredibly friendly.',
  },
  {
    name: 'Ananya Patel',
    rating: 5,
    review: 'Their caramel latte is my daily ritual. Perfectly made every single time. Love this place!',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }).map((_, i) => (
      <span key={i} className="text-accent text-xl">★</span>
    ));
  };

  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      suppressHydrationWarning
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          What Our Customers Say
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12">
          Real reviews from our happy customers
        </p>

        <div className="relative bg-secondary rounded-2xl shadow-2xl p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="mb-4 flex justify-center gap-1">
                {renderStars(testimonials[currentIndex].rating)}
              </div>
              <p className="font-lato text-xl text-text mb-6 italic leading-relaxed">
                "{testimonials[currentIndex].review}"
              </p>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="font-playfair text-xl font-bold text-primary">
                  {testimonials[currentIndex].name}
                </span>
                <span className="bg-accent text-white text-xs px-3 py-1 rounded-full font-lato font-medium">
                  Verified Customer
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <button
                onClick={prevTestimonial}
                suppressHydrationWarning
                className="bg-primary text-secondary w-12 h-12 rounded-full flex items-center justify-center hover:bg-accent transition-colors duration-300"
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
                  <path d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <button
                onClick={nextTestimonial}
                suppressHydrationWarning
                className="bg-primary text-secondary w-12 h-12 rounded-full flex items-center justify-center hover:bg-accent transition-colors duration-300"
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
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-primary' : 'bg-gray-300'
                }`}
                suppressHydrationWarning
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
