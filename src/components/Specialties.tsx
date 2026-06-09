'use client';

import { motion } from 'framer-motion';
import { SpecialtyItem } from '@/types';

const specialtyItems: SpecialtyItem[] = [
  {
    id: 'specialty1',
    name: 'Signature Chocolate Truffle Cake',
    description: 'Our signature cake with layers of rich chocolate and truffle filling, topped with chocolate ganache',
    price: 550,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
    badge: 'Must Try!',
  },
  {
    id: 'specialty2',
    name: 'Classic Butter Croissant',
    description: 'Perfectly flaky and buttery, our croissants are made fresh every morning using traditional French techniques',
    price: 85,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    badge: 'Must Try!',
  },
  {
    id: 'specialty3',
    name: 'House Special Caramel Latte',
    description: 'Our signature beverage featuring smooth espresso, steamed milk, and house-made caramel syrup',
    price: 190,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    badge: 'Must Try!',
  },
];

export default function Specialties() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="specialties"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-secondary"
      suppressHydrationWarning
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Our Specialties
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12 max-w-2xl mx-auto">
          Discover our most loved creations, crafted with passion and the finest ingredients
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialtyItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-background rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full font-lato font-bold text-sm">
                  {item.badge}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-2xl font-bold text-primary mb-3">
                  {item.name}
                </h3>
                <p className="font-lato text-text mb-4 text-sm leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-playfair text-3xl font-bold text-accent">
                    ₹{item.price}
                  </span>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <button
                      onClick={() => scrollToSection('order')}
                      suppressHydrationWarning
                      className="bg-primary text-secondary px-4 py-2 rounded-full font-lato font-medium hover:bg-accent transition-colors duration-300"
                    >
                      Order Now
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
