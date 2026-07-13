import { z } from 'zod';

export const urlFormSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, 'Please enter a website URL.')
    .url('Please enter a valid URL, including https://'),
});

export type UrlFormValues = z.infer<typeof urlFormSchema>;
