// src/lib/validations/product.js
import { z } from 'zod';

export const productSchema = z.object({
  name: z.string()
    .min(1, 'Product name is required')
    .max(100, 'Product name must be less than 100 characters'),
  
  price: z.number()
    .positive('Price must be greater than 0')
    .min(0.01, 'Price must be at least 0.01'),
  
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),  // ← optional ကို နောက်ဆုံးမှာထားပါ
});

export const updateProductSchema = productSchema.partial();

export const productIdSchema = z.object({
  id: z.string().regex(/^\d+$/, 'Invalid product ID'),
});