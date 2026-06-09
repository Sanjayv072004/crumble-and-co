'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { orderSchema, OrderFormData } from '@/lib/validations';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import QuantitySelector from '@/components/QuantitySelector';

const pickupTimeSlots = [
  '8:00 AM - 9:00 AM',
  '9:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM',
  '4:00 PM - 5:00 PM',
  '5:00 PM - 6:00 PM',
  '6:00 PM - 7:00 PM',
  '7:00 PM - 8:00 PM',
];

export default function Order() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { cart, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Omit<OrderFormData, 'cart'>>({
    resolver: zodResolver(orderSchema.omit({ cart: true })),
  });

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const onSubmit = async (data: Omit<OrderFormData, 'cart'>) => {
    if (cart.length === 0) {
      toast.error('Please add items to your cart before placing an order');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: OrderFormData = {
        ...data,
        cart: cart.map((entry) => ({
          id: entry.item.id,
          name: entry.item.name,
          price: entry.item.price,
          quantity: entry.quantity,
        })),
      };

      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit order');
      }

      toast.success('Order placed successfully! Check your email for confirmation.');
      clearCart();
      reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to submit order');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="order"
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
          Place Your Order
        </h2>
        <p className="font-lato text-lg text-text text-center mb-12 max-w-2xl mx-auto">
          Review your cart and fill out the form below — we&apos;ll have your order ready for pickup
        </p>

        {/* Cart Summary */}
        <div className="bg-background p-6 sm:p-8 rounded-2xl shadow-lg mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h3 className="font-playfair text-2xl font-bold text-primary">Your Cart</h3>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="font-lato text-sm text-red-600 hover:text-red-800 font-medium transition-colors duration-200 self-start sm:self-auto"
              >
                Clear Cart
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="font-lato text-text text-center py-8">
              Your cart is empty. Browse our menu above! 🥐
            </p>
          ) : (
            <>
              <div className="hidden md:grid md:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 pb-3 border-b border-gray-200 font-lato text-sm font-bold text-primary">
                <span>Item</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Price</span>
                <span className="text-right">Total</span>
                <span className="sr-only">Remove</span>
              </div>

              <div className="space-y-4 mt-4">
                {cart.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-3 md:gap-4 items-center py-4 border-b border-gray-100 last:border-0"
                  >
                    <span className="font-lato font-medium text-text">
                      {entry.item.name}
                    </span>

                    <div className="flex md:justify-center">
                      <QuantitySelector
                        quantity={entry.quantity}
                        onDecrease={() =>
                          updateQuantity(entry.item.id, entry.quantity - 1)
                        }
                        onIncrease={() =>
                          updateQuantity(entry.item.id, entry.quantity + 1)
                        }
                        size="sm"
                      />
                    </div>

                    <span className="font-lato text-text md:text-right">
                      <span className="md:hidden font-medium text-primary mr-2">
                        Price:
                      </span>
                      ₹{entry.item.price}
                    </span>

                    <span className="font-lato font-bold text-accent md:text-right">
                      <span className="md:hidden font-medium text-primary mr-2">
                        Total:
                      </span>
                      ₹{entry.item.price * entry.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(entry.item.id)}
                      aria-label={`Remove ${entry.item.name}`}
                      className="font-lato text-sm text-red-600 hover:text-red-800 font-medium transition-colors duration-200 justify-self-start md:justify-self-end"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6 pt-4 border-t border-gray-200">
                <div className="text-right">
                  <span className="font-lato text-text mr-4">Subtotal:</span>
                  <span className="font-playfair text-2xl font-bold text-primary">
                    ₹{subtotal}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Order Form + Bakery Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-background p-8 rounded-2xl shadow-lg"
              suppressHydrationWarning
            >
              <h3 className="font-playfair text-2xl font-bold text-primary mb-6">
                Order Details
              </h3>

              <div className="mb-4">
                <label className="block font-lato font-medium text-text mb-2">
                  Full Name *
                </label>
                <input
                  {...register('fullName')}
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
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

              <div className="mb-4">
                <label className="block font-lato font-medium text-text mb-2">
                  Phone *
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  placeholder="Enter your 10-digit phone number"
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div className="mb-4">
                <label className="block font-lato font-medium text-text mb-2">
                  Special Instructions
                </label>
                <textarea
                  {...register('specialInstructions')}
                  rows={3}
                  placeholder="Any special requests or instructions"
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div className="mb-4">
                <label className="block font-lato font-medium text-text mb-2">
                  Pickup Date *
                </label>
                <input
                  {...register('pickupDate')}
                  type="date"
                  min={getMinDate()}
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.pickupDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.pickupDate.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label className="block font-lato font-medium text-text mb-2">
                  Pickup Time *
                </label>
                <select
                  {...register('pickupTime')}
                  className="w-full border border-gray-300 rounded-lg p-4 font-lato focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select pickup time</option>
                  {pickupTimeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.pickupTime && (
                  <p className="text-red-500 text-sm mt-1">{errors.pickupTime.message}</p>
                )}
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                  className="w-full bg-primary text-secondary py-4 rounded-full font-lato font-bold hover:bg-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Placing Order...' : 'Place My Order'}
                </button>
              </motion.div>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-background p-8 rounded-2xl shadow-lg h-full">
              <h3 className="font-playfair text-2xl font-bold text-primary mb-6">
                Bakery Information
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-lato font-medium text-primary">Address</p>
                    <p className="font-lato text-text text-sm">
                      123 Bakery Street, Sweet Town, ST 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-lato font-medium text-primary">Phone</p>
                    <p className="font-lato text-text text-sm">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <p className="font-lato font-medium text-primary">Email</p>
                    <p className="font-lato text-text text-sm">hello@crumbleandco.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <p className="font-lato font-medium text-primary">Hours</p>
                    <p className="font-lato text-text text-sm">
                      Mon - Sat: 8:00 AM - 8:00 PM
                    </p>
                    <p className="font-lato text-text text-sm">Sunday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.441274779623!2d72.8258!3d19.0441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAyJzM4LjgiTiA3MsKwNDknMzIuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bakery location map"
                />
              </div>

              <div>
                <p className="font-lato font-medium text-primary mb-3">Follow Us</p>
                <div className="flex gap-4">
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary hover:bg-accent transition-colors duration-300"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary hover:bg-accent transition-colors duration-300"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary hover:bg-accent transition-colors duration-300"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
