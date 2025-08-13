import { z } from "zod";

export const SignupValidation = z
   .object({
      role: z.enum(["learner", "educator"], {
         error: "Role is required",
      }),
      username: z.string({ message: "Username must not be empty" }),
      email: z
         .string({ message: "Email must not be empty" })
         .email({ message: "PLease enter your valid email format" }),
      password: z
         .string({ message: "Password must not be empty" })
         .min(6, "Password must be at least 6 characters long")
         .max(20, "Password must be at most 20 characters long")
         .regex(/^(?=.*[a-z])/, "Password must contain at least one lowercase letter")
         .regex(/^(?=.*[A-Z])/, "Password must contain at least one uppercase letter")
         .regex(/^(?=.*\d)/, "Password must contain at least one number")
         .regex(/^(?=.*[@$!%*?&])/, "Password must contain at least one special character"),
      checkedAgree: z.array(z.string()).refine((value) => value.length > 0, {
         message: " ",
      }),
   })
   .required();

export type SignupType = z.infer<typeof SignupValidation>;
