import { useTranslations } from 'next-intl';
import { z } from 'zod';

export const PersonalOnBoardValidation = () => {
   const t = useTranslations();

   return z
      .object({
         age: z
            .number()
            .min(10, t('validation.age.min', { min: 10 }))
            .max(50, t('validation.age.max', { max: 50 }))
            .refine((val) => Number.isInteger(val), t('validation.age.integer')),
         education: z.string().min(1, t('validation.education.required')),
      })
      .required();
};

export type PersonalOnBoardType = z.infer<ReturnType<typeof PersonalOnBoardValidation>>;
