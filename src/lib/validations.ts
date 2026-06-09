import { z } from 'zod';

const cartItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().positive(),
  quantity: z.number().int().min(1),
});

export const orderSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Invalid email address'),
  phone: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      'Phone must be a valid 10-digit number starting with 6-9'
    ),
  specialInstructions: z.string().optional(),
  pickupDate: z.string().refine((date) => {
    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);
    const tomorrow = new Date();
    tomorrow.setHours(0, 0, 0, 0);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return selectedDate >= tomorrow;
  }, 'Pickup date must be a future date'),
  pickupTime: z.string().min(1, 'Please select a pickup time'),
  cart: z.array(cartItemSchema).min(1, 'Cart must contain at least one item'),
});

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Invalid email address'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(500, 'Message must be less than 500 characters'),
});

export type OrderFormData = z.infer<typeof orderSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
