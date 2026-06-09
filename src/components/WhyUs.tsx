'use client';

import { motion } from 'framer-motion';

const features = [
  {
    icon: '🌅',
    title: 'Fresh Daily',
    description: 'Baked every morning using the freshest ingredients',
  },
  {
    icon: '🌿',
    title: 'Natural Ingredients',
    description: 'No preservatives, only pure and natural ingredients',
  },
  {
    icon: '🎂',
    title: 'Custom Orders',
    description: 'Personalized cakes for your special celebrations',
  },
  {
    icon: '☕',
    title: 'Signature Beverages',
    description: 'Unique recipes crafted by our expert baristas',
  },
  {
    icon: '🏠',
    title: 'Cozy Ambiance',
    description: 'Warm, inviting space for a delightful dine-in experience',
  },
  {
    icon: '🚚',
    title: 'Delivery Available',
    description: 'Same-day delivery for orders within the city',
  },
];

export default function WhyUs() {
  return (
    <section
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
          Why Choose Us
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12 max-w-2xl mx-auto">
          Experience the difference that passion and quality make in every bite
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-background p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-2 hover:border-accent text-center"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="font-playfair text-xl font-bold text-primary mb-3">
                {feature.title}
              </h3>
              <p className="font-lato text-text text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
