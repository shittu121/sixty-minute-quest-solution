import { z } from "zod";

export const TaskFormValidation = z.object({
  title: z.string().max(10, { message: "Max of 10 characters" }),
  description: z.string()
    .min(10, { message: "Description must be at least 10 characters." })
    .max(500, { message: "Description must not exceed 500 characters." }).optional(),
  priority: z.string(),
  dueDate: z.string().optional(),
  });


export type TaskFormData = z.infer<typeof TaskFormValidation>;
