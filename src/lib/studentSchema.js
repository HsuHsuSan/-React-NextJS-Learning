import { z } from 'zod';

export const studentSchema = z.object({
  id: z.string().optional(),
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .nonempty("Name is required"),
  email: z.string()
    .email("Enter a valid email address")
    .nonempty("Email is required"),
  grade: z.string()
    .min(1, "Please select a grade")
    .nonempty("Grade is required"),
  age: z.number()
    .min(5, "Age must be at least 5 years")
    .max(100, "Age must be less than 100 years"),
});