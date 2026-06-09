'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { menuItems, menuCategories } from '@/data/menuItems';
import { useCart } from '@/context/CartContext';
import QuantitySelector from '@/components/QuantitySelector';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>('Cakes');
  const { addToCart, getItemQuantity, updateQuantity } = useCart();

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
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
          Our Menu
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12 max-w-2xl mx-auto">
          Freshly baked every morning with love and the finest ingredients
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuCategories.map((category) => (
            <motion.button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-lato font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-secondary'
                  : 'bg-secondary text-text hover:bg-accent hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const quantity = getItemQuantity(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-secondary rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-2 hover:border-accent"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-primary mb-2">
                    {item.name}
                  </h3>
                  <p className="font-lato text-text mb-4 text-sm">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-playfair text-2xl font-bold text-accent">
                      ₹{item.price}
                    </span>
                    {quantity === 0 ? (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          suppressHydrationWarning
                          className="bg-primary text-secondary px-4 py-2 rounded-full font-lato font-medium hover:bg-accent transition-colors duration-300"
                        >
                          Add to Cart
                        </button>
                      </motion.div>
                    ) : (
                      <QuantitySelector
                        quantity={quantity}
                        onDecrease={() => updateQuantity(item.id, quantity - 1)}
                        onIncrease={() => updateQuantity(item.id, quantity + 1)}
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
