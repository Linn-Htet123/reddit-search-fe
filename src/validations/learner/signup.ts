import { useTranslations } from 'next-intl';
import { z } from 'zod';

export const SignupValidation = () => {
   const t = useTranslations();
   return z
      .object({
         username: z.string().min(1, t('username-required')),
         email: z.string({ message: t('email-required') }).email({ message: t('email-invalid') }),
         password: z
            .string({ message: t('password-required') })
            .min(6, t('password-min-lenght'))
            .max(20, t('password-max-lenght'))
            .regex(/^(?=.*[a-z])/, t('password-lower'))
            .regex(/^(?=.*[A-Z])/, t('password-upper'))
            .regex(/^(?=.*\d)/, t('password-number'))
            .regex(/^(?=.*[@$!%*?&])/, t('password-special-char')),
         checkedAgree: z.array(z.string()).refine((value) => value.length > 0, {
            message: ' ',
         }),
      })
      .required();
};

export type SignupType = z.infer<ReturnType<typeof SignupValidation>>;
