import * as z from "zod";

const objectIdValidator = z
  .string()
  .length(24, { message: "Invalid ObjectId length" })
  .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid ObjectId format" });

const strongPasswordSchema = z
  .string()
  .min(8, { message: "Password must be at least 8 characters long" })
  .regex(/[A-Z]/, {
    message: "Password must contain at least one uppercase letter",
  })
  .regex(/[a-z]/, {
    message: "Password must contain at least one lowercase letter",
  })
  .regex(/[0-9]/, { message: "Password must contain at least one number" })
  .regex(/[^A-Za-z0-9]/, {
    message: "Password must contain at least one special character",
  });

const newUserValidator = z.object({
  name: z.string().min(2).max(100),
  email: z.email().min(5).max(100),
  password: strongPasswordSchema,
  role: z.string().min(3).max(20),
});

const userLoginValidator = z.object({
  email: z.email().min(5).max(100),
  password: z.string().min(8).max(100),
});

export { newUserValidator, userLoginValidator, objectIdValidator };
