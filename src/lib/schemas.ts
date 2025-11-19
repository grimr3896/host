import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters long.'),
});

export const foodReviewSchema = z.object({
  menuItemId: z.string(),
  reviewerName: z.string().min(2, "Name is required."),
  rating: z.number().min(1, "Rating is required.").max(5),
  reviewText: z.string().min(10, "Review must be at least 10 characters."),
  photoUrl: z.string().url().optional(),
});


export const experienceCommentSchema = z.object({
  commenterName: z.string().min(2, "Name is required."),
  commentText: z.string().min(10, "Comment must be at least 10 characters long."),
});
