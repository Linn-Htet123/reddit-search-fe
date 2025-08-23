import { z } from "zod";

export const OTPVerifyForm = () => {
   return z.object({
      pin: z.string().min(6, {
         message: 'Your one-time password must be 6 characters.',
      }),
   });
};

export type OTPVerifyType = z.infer<ReturnType<typeof OTPVerifyForm>>;
