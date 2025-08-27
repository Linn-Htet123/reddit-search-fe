import { useTranslations } from 'next-intl';
import { z } from 'zod';

export const OTPVerifyForm = () => {
   const t = useTranslations();
   return z.object({
      otp: z.string().min(6, { message: t('otp-error') }),
   });
};


export type OTPVerifyType = z.infer<ReturnType<typeof OTPVerifyForm>>;
