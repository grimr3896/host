import { z } from 'zod';

export const reservationSchema = z.object({
  checkIn: z.date({
    required_error: 'Check-in date is required.',
  }),
  checkOut: z.date({
    required_error: 'Check-out date is required.',
  }),
  roomType: z.string().min(1, 'Please select a room type.'),
  guests: z.coerce.number().min(1, 'At least one guest is required.'),
  fullName: z.string().min(2, 'Full name is required.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
}).refine(data => data.checkOut > data.checkIn, {
  message: 'Check-out date must be after check-in date.',
  path: ['checkOut'],
});


export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters long.'),
});
