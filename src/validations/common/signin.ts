import { useTranslations } from 'next-intl';
import { z } from 'zod';

export const SignInValidation = () => {
   const t = useTranslations();
   return z.object({
      email: z.string({ message: t('email-required') }).email({ message: t('email-invalid') }),
      password: z.string({ message: t('password-required') }).min(6, t('password-min-lenght')),
      rememberMe: z.boolean().optional(),
   });
};

export type SignInType = z.infer<ReturnType<typeof SignInValidation>>;
