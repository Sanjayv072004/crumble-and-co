'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, ContactFormData } from '@/lib/validations';
import toast from 'react-hot-toast';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      toast.success('Message sent successfully!');
      reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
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
          Get In Touch
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12 max-w-2xl mx-auto">
          Have a question or feedback? We'd love to hear from you
        </p>

        <div className="max-w-3xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-secondary p-8 rounded-2xl shadow-lg"
              suppressHydrationWarning
            >
              <div className="mb-4">
                <label className="block font-lato font-medium text-text mb-2">
                  Name *
                </label>
                <input
                  {...register('name')}
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="mb-4">
                <label className="block font-lato font-medium text-text mb-2">
                  Email *
                </label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label className="block font-lato font-medium text-text mb-2">
                  Message *
                </label>
                <textarea
                  {...register('message')}
                  rows={5}
                  placeholder="Enter your message"
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                  className="w-full bg-primary text-secondary py-4 rounded-full font-lato font-bold hover:bg-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
              <span className="text-3xl mb-2 block">📍</span>
              <h3 className="font-playfair text-lg font-bold text-primary mb-1">Address</h3>
              <p className="font-lato text-text text-sm">
                123 Bakery Street, Sweet Town, ST 12345
              </p>
            </div>

            <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
              <span className="text-3xl mb-2 block">📞</span>
              <h3 className="font-playfair text-lg font-bold text-primary mb-1">Phone</h3>
              <p className="font-lato text-text text-sm">+91 98765 43210</p>
            </div>

            <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
              <span className="text-3xl mb-2 block">✉️</span>
              <h3 className="font-playfair text-lg font-bold text-primary mb-1">Email</h3>
              <p className="font-lato text-text text-sm">hello@crumbleandco.com</p>
            </div>

            <div className="bg-secondary p-6 rounded-xl shadow-lg text-center">
              <span className="text-3xl mb-2 block">🕐</span>
              <h3 className="font-playfair text-lg font-bold text-primary mb-1">Hours</h3>
              <p className="font-lato text-text text-sm">
                Mon - Sat: 8:00 AM - 8:00 PM
              </p>
              <p className="font-lato text-text text-sm">Sunday: 9:00 AM - 6:00 PM</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
